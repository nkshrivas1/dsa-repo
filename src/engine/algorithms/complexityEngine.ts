import { ComplexityVizState, VisualizationStep } from '../../types/visualization';

export function generateComplexitySteps(
  mode: ComplexityVizState['mode'],
  nValue = 16
): VisualizationStep<ComplexityVizState>[] {
  const nValues = mode === 'notations' || mode === 'growth' ? [4, 8, 16, 32] : [nValue];

  if (mode === 'data-structures') {
    return [
      {
        stepIndex: 0,
        title: 'Linear Data Structures',
        explanation: 'Arrays, Linked Lists, Stacks, and Queues arrange data sequentially.',
        codeLine: 6,
        variables: { category: 'Linear', examples: 'Array, List, Stack, Queue' },
        state: {
          kind: 'complexity',
          mode: 'data-structures',
          nValue,
          activeCurves: ['O(1)', 'O(n)'],
          highlightedConcept: 'linear',
          banner: 'Linear: Sequential Element Ordering',
        },
      },
      {
        stepIndex: 1,
        title: 'Non-Linear Data Structures',
        explanation: 'Trees, Heaps, and Graphs model hierarchies and many-to-many networks.',
        codeLine: 9,
        variables: { category: 'Non-Linear', examples: 'Tree, Heap, Graph' },
        state: {
          kind: 'complexity',
          mode: 'data-structures',
          nValue,
          activeCurves: ['O(log n)', 'O(n log n)'],
          highlightedConcept: 'non-linear',
          banner: 'Non-Linear: Hierarchical & Networked',
        },
      },
    ];
  }

  if (mode === 'tradeoff') {
    return [
      {
        stepIndex: 0,
        title: 'Time-Optimal vs Space-Optimal',
        explanation: 'Compare O(n²) nested loop (O(1) space) vs O(n) lookup table (O(n) extra space).',
        codeLine: 6,
        variables: { n: nValue, 'O(n^2) ops': nValue * nValue, 'O(n) ops': nValue },
        state: {
          kind: 'complexity',
          mode: 'tradeoff',
          nValue,
          activeCurves: ['O(n)', 'O(n²)'],
          highlightedConcept: 'tradeoff',
          banner: `At n=${nValue}: ${nValue} ops vs ${nValue * nValue} ops`,
        },
      },
      {
        stepIndex: 1,
        title: 'Trade Extra Memory for Speed',
        explanation: `Allocating a ${nValue}-slot lookup table eliminates nested checks!`,
        codeLine: 8,
        variables: { n: nValue, speedup: `${nValue}x fewer ops` },
        state: {
          kind: 'complexity',
          mode: 'tradeoff',
          nValue,
          activeCurves: ['O(1)', 'O(n)', 'O(n²)'],
          highlightedConcept: 'hash',
          banner: `Speedup: ${nValue}x faster using O(n) extra space`,
        },
      },
    ];
  }

  return nValues.map((n, idx) => ({
    stepIndex: idx,
    title: `Growth at n = ${n}`,
    explanation: `Compare operation counts at n=${n}: O(1)=1, O(log n)=${Math.ceil(Math.log2(n))}, O(n)=${n}, O(n log n)=${Math.round(n * Math.log2(n))}, O(n²)=${n * n}.`,
    codeLine: 6 + idx,
    variables: {
      n,
      'O(1)': 1,
      'O(log n)': Math.ceil(Math.log2(n)),
      'O(n)': n,
      'O(n log n)': Math.round(n * Math.log2(n)),
      'O(n²)': n * n,
    },
    state: {
      kind: 'complexity',
      mode,
      nValue: n,
      activeCurves: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
      banner: `Asymptotic Growth Comparison (n = ${n})`,
    },
  }));
}
