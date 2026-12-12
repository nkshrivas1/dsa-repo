import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { usePageSeo } from '../utils/seo';

const COMPLEXITY_CLASSES = [
  { id: 'O(1)', label: 'O(1) Constant', color: '#059669', fn: () => 1 },
  { id: 'O(log n)', label: 'O(log n) Logarithmic', color: '#0284c7', fn: (n: number) => Math.max(1, Math.log2(n)) },
  { id: 'O(n)', label: 'O(n) Linear', color: '#2563eb', fn: (n: number) => n },
  { id: 'O(n log n)', label: 'O(n log n) Linearithmic', color: '#d97706', fn: (n: number) => n * Math.log2(n) },
  { id: 'O(n²)', label: 'O(n²) Quadratic', color: '#7c3aed', fn: (n: number) => n * n },
  { id: 'O(2ⁿ)', label: 'O(2ⁿ) Exponential', color: '#dc2626', fn: (n: number) => Math.pow(2, Math.min(n, 20)) },
];

const ALGORITHM_TABLE = [
  { name: 'Array Access (by index)', best: 'O(1)', avg: 'O(1)', worst: 'O(1)', space: 'O(1)' },
  { name: 'Array Insert / Delete (middle)', best: 'O(1)', avg: 'O(n)', worst: 'O(n)', space: 'O(1)' },
  { name: 'Linear Search', best: 'O(1)', avg: 'O(n)', worst: 'O(n)', space: 'O(1)' },
  { name: 'Binary Search (sorted)', best: 'O(1)', avg: 'O(log n)', worst: 'O(log n)', space: 'O(1)' },
  { name: 'Bubble Sort (optimized)', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  { name: 'Insertion Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  { name: 'Selection Sort', best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  { name: 'Merge Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
  { name: 'Quick Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
  { name: 'HeapSort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
  { name: 'Stack Push / Pop', best: 'O(1)', avg: 'O(1)', worst: 'O(1)', space: 'O(1)' },
  { name: 'Queue Enqueue / Dequeue', best: 'O(1)', avg: 'O(1)', worst: 'O(1)', space: 'O(1)' },
  { name: 'BST Search / Insert / Delete', best: 'O(log n)', avg: 'O(log n)', worst: 'O(n)', space: 'O(h)' },
  { name: 'Hash Table Lookup', best: 'O(1)', avg: 'O(1)', worst: 'O(n)', space: 'O(m + n)' },
  { name: 'BFS / DFS Graph Traversal', best: 'O(V + E)', avg: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
  { name: "Dijkstra's Algorithm (Heap)", best: 'O((V+E) log V)', avg: 'O((V+E) log V)', worst: 'O((V+E) log V)', space: 'O(V + E)' },
  { name: 'Bellman-Ford Algorithm', best: 'O(VE)', avg: 'O(VE)', worst: 'O(VE)', space: 'O(V)' },
  { name: 'Floyd-Warshall Algorithm', best: 'O(V³)', avg: 'O(V³)', worst: 'O(V³)', space: 'O(V²)' },
];

export const ComplexityPage: React.FC = () => {
  const [n, setN] = useState(16);
  const [enabled, setEnabled] = useState<string[]>(COMPLEXITY_CLASSES.map((c) => c.id));

  usePageSeo({
    title: 'Algorithm Complexity Analysis & Growth Lab | DSAverse',
    description:
      'Compare O(1), O(log n), O(n), O(n log n), O(n²), and O(2ⁿ) runtime growth curves and algorithm time/space complexity reference tables.',
    canonicalPath: '/complexity',
  });

  const toggleCurve = (id: string) => {
    setEnabled((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const maxY = Math.max(50, n * n);

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900 dark:bg-[#111318] dark:text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Complexity Analysis &amp; Growth Lab
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Adjust input size <span className="font-mono font-semibold">n</span> and compare algorithm growth curves.
          </p>
        </div>

        <div className="clean-panel rounded-lg p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <label className="flex min-w-[220px] flex-1 flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>
                Input Size: <span className="font-mono font-bold text-slate-900 dark:text-white">n = {n}</span>
              </span>
              <input
                type="range"
                min={2}
                max={64}
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
                className="accent-blue-600"
              />
            </label>

            <div className="flex flex-wrap gap-1.5">
              {COMPLEXITY_CLASSES.map((c) => {
                const active = enabled.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleCurve(c.id)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${
                      active
                        ? 'border-slate-300 bg-slate-100 text-slate-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white'
                        : 'border-slate-200 bg-white text-slate-400 dark:border-zinc-800 dark:bg-zinc-900'
                    }`}
                  >
                    <span
                      className="mr-1.5 inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: c.color }}
                    />
                    {c.id}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
            <svg viewBox="0 0 680 280" className="h-64 w-full min-w-[480px]">
              {[0, 1, 2, 3, 4].map((row) => {
                const y = 240 - row * 52;
                return (
                  <line
                    key={row}
                    x1={50}
                    y1={y}
                    x2={640}
                    y2={y}
                    stroke="rgba(100,116,139,0.18)"
                    strokeWidth={1}
                  />
                );
              })}
              <line x1={50} y1={20} x2={50} y2={240} stroke="#64748b" strokeWidth={1.5} />
              <line x1={50} y1={240} x2={640} y2={240} stroke="#64748b" strokeWidth={1.5} />

              {COMPLEXITY_CLASSES.filter((c) => enabled.includes(c.id)).map((curve) => {
                const pts: string[] = [];
                const steps = 24;
                for (let s = 0; s <= steps; s++) {
                  const curN = 1 + (s / steps) * (n - 1);
                  const x = 50 + (s / steps) * 580;
                  const val = curve.fn(curN);
                  const y = 240 - Math.min(215, (val / maxY) * 215);
                  pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
                }
                const lastPt = pts[pts.length - 1].split(',');
                return (
                  <g key={curve.id}>
                    <polyline fill="none" stroke={curve.color} strokeWidth={2.6} points={pts.join(' ')} />
                    <circle cx={lastPt[0]} cy={lastPt[1]} r={4} fill={curve.color} />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {COMPLEXITY_CLASSES.map((c) => {
              const ops = Math.round(c.fn(n));
              return (
                <div key={c.id} className="clean-subtle rounded-md p-2.5">
                  <div className="font-mono text-xs font-bold" style={{ color: c.color }}>
                    {c.id}
                  </div>
                  <div className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-white">
                    {c.id === 'O(2ⁿ)' && n > 20 ? '> 1M' : ops.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-slate-500">ops @ n={n}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="clean-panel overflow-hidden rounded-lg">
          <div className="border-b border-slate-200 px-4 py-3 dark:border-zinc-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Algorithm Time &amp; Space Complexity Reference
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 dark:bg-zinc-900/70 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-2.5">Algorithm / Operation</th>
                  <th className="px-4 py-2.5">Best</th>
                  <th className="px-4 py-2.5">Average</th>
                  <th className="px-4 py-2.5">Worst</th>
                  <th className="px-4 py-2.5">Aux Space</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                {ALGORITHM_TABLE.map((row) => (
                  <tr key={row.name} className="hover:bg-slate-50 dark:hover:bg-zinc-800/40">
                    <td className="px-4 py-2 font-medium text-slate-800 dark:text-slate-200">{row.name}</td>
                    <td className="px-4 py-2 font-mono text-emerald-700 dark:text-emerald-400">{row.best}</td>
                    <td className="px-4 py-2 font-mono text-amber-700 dark:text-amber-400">{row.avg}</td>
                    <td className="px-4 py-2 font-mono text-rose-700 dark:text-rose-400">{row.worst}</td>
                    <td className="px-4 py-2 font-mono text-blue-700 dark:text-blue-400">{row.space}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};
