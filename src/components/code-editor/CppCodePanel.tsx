import React, { useEffect, useRef, useState } from 'react';
import Editor, { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { AlertCircle, CheckCircle2, Play, RotateCcw, Terminal } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { runCppInBrowser, type CppRunResult } from '../../utils/cppRunner';

loader.config({ monaco });

interface CppCodePanelProps {
  code: string;
  activeLine: number;
  variables: Record<string, string | number>;
  inputOutput: { input: string; output: string };
}

export const CppCodePanel: React.FC<CppCodePanelProps> = ({
  code,
  activeLine,
  variables,
  inputOutput,
}) => {
  const theme = useAppStore((s) => s.theme);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const decorationsRef = useRef<string[]>([]);

  const [editableCode, setEditableCode] = useState(code);
  const [stdin, setStdin] = useState('');
  const [runResult, setRunResult] = useState<CppRunResult | null>(null);

  useEffect(() => {
    setEditableCode(code);
    setStdin('');
    setRunResult(null);
  }, [code]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor || !activeLine) return;
    const totalLines = editor.getModel()?.getLineCount() ?? 1;
    const clampedLine = Math.max(1, Math.min(activeLine, totalLines));

    decorationsRef.current = editor.deltaDecorations(decorationsRef.current, [
      {
        range: new monaco.Range(clampedLine, 1, clampedLine, 1),
        options: {
          isWholeLine: true,
          className: 'monaco-highlight-line',
          glyphMarginClassName: 'monaco-highlight-glyph',
        },
      },
    ]);
    editor.revealLineInCenterIfOutsideViewport(clampedLine);
  }, [activeLine, editableCode]);

  const lineCount = editableCode.split('\n').length;
  const lineHeight = 19;
  const editorHeight = Math.min(820, Math.max(180, lineCount * lineHeight + 24));
  const isModified = editableCode !== code;

  const handleRun = () => {
    const result = runCppInBrowser(editableCode, stdin);
    setRunResult(result);
  };

  const handleReset = () => {
    setEditableCode(code);
    setRunResult(null);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] text-slate-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <span>Editable C++ • Step Sync</span>
          <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
            Line {activeLine}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {isModified && (
            <button
              type="button"
              onClick={handleReset}
              title="Reset C++ code to default"
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200 dark:hover:bg-zinc-700"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={handleRun}
            title="Run C++ code directly in browser"
            className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-emerald-700 active:scale-[0.98]"
          >
            <Play className="h-3 w-3 fill-current" />
            Run
          </button>
        </div>
      </div>

      {Object.keys(variables).length > 0 && (
        <div className="rounded-md border border-slate-200 bg-slate-50 p-2.5 dark:border-zinc-800 dark:bg-zinc-900/70">
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Variables
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(variables).map(([k, v]) => (
              <span
                key={k}
                className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-xs text-slate-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
              >
                <span className="text-slate-400">{k}=</span>
                {String(v)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Dynamic-height Editor */}
      <div
        style={{ height: `${editorHeight}px` }}
        className="overflow-hidden rounded-md border border-slate-200 dark:border-zinc-800"
      >
        <Editor
          height={`${editorHeight}px`}
          defaultLanguage="cpp"
          value={editableCode}
          onChange={(val) => setEditableCode(val ?? '')}
          theme={theme === 'dark' ? 'vs-dark' : 'vs'}
          onMount={(editor) => {
            editorRef.current = editor;
          }}
          options={{
            readOnly: false,
            minimap: { enabled: false },
            fontSize: 12,
            lineHeight,
            lineNumbers: 'on',
            glyphMargin: true,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            renderLineHighlight: 'none',
            padding: { top: 10, bottom: 10 },
            scrollbar: {
              vertical: 'auto',
              horizontal: 'auto',
              alwaysConsumeMouseWheel: false,
            },
          }}
        />
      </div>

      {/* Custom Input (stdin) */}
      <div className="rounded-md border border-slate-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <label
          htmlFor="cpp-custom-stdin"
          className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
        >
          Custom Input (stdin for cin)
        </label>
        <textarea
          id="cpp-custom-stdin"
          rows={2}
          value={stdin}
          onChange={(e) => setStdin(e.target.value)}
          placeholder="Optional space/newline input for cin >> ... (or edit values directly in main() above)"
          className="w-full resize-y rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-800 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-200 dark:placeholder:text-zinc-500"
        />
      </div>

      {/* Execution Output */}
      {runResult && (
        <div
          className={`rounded-md border p-3 font-mono text-xs ${
            runResult.success
              ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30'
              : 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30'
          }`}
        >
          <div className="mb-1.5 flex items-center justify-between font-sans text-[11px] font-semibold">
            <span
              className={`flex items-center gap-1.5 ${
                runResult.success
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {runResult.success ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <AlertCircle className="h-3.5 w-3.5" />
              )}
              {runResult.success ? 'Program Output' : 'Execution Error'}
            </span>
            <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
              {runResult.durationMs} ms • Browser Runner
            </span>
          </div>
          <pre
            className={`whitespace-pre-wrap break-words ${
              runResult.success
                ? 'text-slate-800 dark:text-slate-100'
                : 'text-rose-800 dark:text-rose-200'
            }`}
          >
            {runResult.success ? runResult.output : runResult.error}
          </pre>
        </div>
      )}

      {/* Sample Reference I/O */}
      <div className="rounded-md border border-slate-200 bg-slate-50 p-3 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900/70">
        <div className="mb-1 flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Terminal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          Sample Reference I/O
        </div>
        <div className="text-slate-700 dark:text-slate-300">
          <span className="font-semibold">In: </span>
          {inputOutput.input}
        </div>
        <div className="mt-1 text-emerald-700 dark:text-emerald-400">
          <span className="font-semibold">Out: </span>
          {inputOutput.output}
        </div>
      </div>
    </div>
  );
};
