import React from 'react';
import { AnyVizState } from '../../types/visualization';

interface Props {
  state: AnyVizState;
}

export const Fallback2DRenderer: React.FC<Props> = ({ state }) => {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center overflow-auto p-6 text-slate-800 dark:text-slate-200">
      <div className="mb-3 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300">
        2D Low-Power View
      </div>

      {state.kind === 'array' && (
        <div className="flex flex-wrap justify-center gap-2.5">
          {state.items.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col items-center rounded-lg border px-4 py-2.5 ${
                item.highlight === 'active' || item.highlight === 'new'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/20'
                  : item.highlight === 'swap'
                  ? 'border-rose-500 bg-rose-50 dark:bg-rose-500/20'
                  : 'border-slate-200 bg-white dark:border-zinc-700 dark:bg-zinc-800'
              }`}
            >
              <span className="text-base font-bold">{item.value}</span>
              <span className="text-[11px] text-slate-500">[{item.index}]</span>
              {item.address && <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400">{item.address}</span>}
            </div>
          ))}
        </div>
      )}

      {(state.kind === 'sorting' || state.kind === 'searching') && (
        <div className="flex h-48 items-end justify-center gap-2">
          {state.values.map((val, idx) => {
            const max = Math.max(...state.values, 1);
            const hl = state.highlights[idx] ?? 'default';
            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <span className="text-xs font-semibold">{val}</span>
                <div
                  className={`w-8 rounded-t transition-all ${
                    hl === 'sorted' || hl === 'found'
                      ? 'bg-emerald-600'
                      : hl === 'swap'
                      ? 'bg-rose-600'
                      : hl === 'compare' || hl === 'active'
                      ? 'bg-amber-500'
                      : hl === 'eliminated'
                      ? 'bg-slate-300 dark:bg-zinc-700 opacity-50'
                      : 'bg-blue-600'
                  }`}
                  style={{ height: `${Math.max(20, (val / max) * 130)}px` }}
                />
                <span className="text-[10px] text-slate-500">[{idx}]</span>
              </div>
            );
          })}
        </div>
      )}

      {state.kind === 'linked-list' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {state.nodes.map((n, i) => (
            <React.Fragment key={n.id}>
              <div className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-center dark:border-zinc-700 dark:bg-zinc-800">
                <div className="font-bold">{n.value}</div>
                <div className="font-mono text-[10px] text-blue-600 dark:text-blue-400">{n.address}</div>
              </div>
              {i < state.nodes.length - 1 && (
                <span className="text-slate-500">{state.variant === 'doubly' ? '⇄' : '→'}</span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {state.kind === 'oop' && (
        <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
          {state.boxes.map((box) => (
            <div
              key={box.id}
              className="rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-zinc-700 dark:bg-zinc-800"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-900 dark:text-white">{box.label}</span>
                {box.address && (
                  <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400">
                    {box.address}
                  </span>
                )}
              </div>
              {box.subtitle && (
                <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {box.subtitle}
                </div>
              )}
              {(box.members?.length ?? 0) > 0 && (
                <ul className="mt-2 space-y-1 border-t border-slate-100 pt-2 dark:border-zinc-700">
                  {box.members?.map((m, idx) => (
                    <li key={idx} className="flex items-center justify-between font-mono text-[11px]">
                      <span>{m.name}</span>
                      {m.value && <span className="text-blue-600 dark:text-blue-400">{m.value}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {state.kind === 'dp' && (
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${state.cols}, minmax(0, 1fr))` }}>
          {state.cells.map((cell) => (
            <div
              key={`${cell.row}-${cell.col}`}
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-center font-mono text-xs dark:border-zinc-700 dark:bg-zinc-800"
            >
              <div className="font-semibold text-slate-900 dark:text-white">{cell.value}</div>
              <div className="text-[10px] text-slate-400">
                [{cell.row},{cell.col}]
              </div>
            </div>
          ))}
        </div>
      )}

      {state.kind !== 'array' &&
        state.kind !== 'sorting' &&
        state.kind !== 'searching' &&
        state.kind !== 'linked-list' &&
        state.kind !== 'oop' &&
        state.kind !== 'dp' && (
          <div className="max-w-lg rounded-lg border border-slate-200 bg-white p-4 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <p className="text-sm font-semibold">{state.banner || state.kind.toUpperCase()}</p>
            <pre className="mt-2 max-h-48 overflow-auto text-left font-mono text-xs text-slate-600 dark:text-slate-300">
              {JSON.stringify(state, null, 2)}
            </pre>
          </div>
        )}
    </div>
  );
};
