import { ElementHighlight, SearchingVizState, VisualizationStep } from '../../types/visualization';

export function generateLinearSearchSteps(input: number[], target: number): VisualizationStep<SearchingVizState>[] {
  const arr = [...input];
  const steps: VisualizationStep<SearchingVizState>[] = [
    {
      stepIndex: 0,
      title: 'Initialize Linear Search',
      explanation: `Searching for target = ${target} sequentially from index 0 to ${arr.length - 1}.`,
      codeLine: 5,
      variables: { target, i: 0, comparisons: 0 },
      state: {
        kind: 'searching',
        values: arr,
        target,
        highlights: {},
        pointers: { i: 0 },
        comparisons: 0,
        mode: 'linear',
        banner: `Target: ${target}`,
      },
    },
  ];

  for (let i = 0; i < arr.length; i++) {
    const hl: Record<number, ElementHighlight> = {};
    for (let k = 0; k < i; k++) hl[k] = 'eliminated';
    const match = arr[i] === target;
    hl[i] = match ? 'found' : 'active';
    steps.push({
      stepIndex: steps.length,
      title: match ? `Match Found at Index ${i}!` : `Check Index ${i}: ${arr[i]} != ${target}`,
      explanation: match
        ? `arr[${i}] == ${target}! Returning index ${i} after ${i + 1} comparison(s).`
        : `arr[${i}] = ${arr[i]} does not match ${target}. Advance to index ${i + 1}.`,
      codeLine: match ? 7 : 6,
      variables: { i, 'arr[i]': arr[i], target, comparisons: i + 1 },
      state: {
        kind: 'searching',
        values: arr,
        target,
        highlights: hl,
        pointers: { i },
        comparisons: i + 1,
        mode: 'linear',
        banner: match ? `FOUND ${target} at index ${i}` : `Checked ${arr[i]} != ${target}`,
      },
    });
    if (match) return steps;
  }

  steps.push({
    stepIndex: steps.length,
    title: 'Target Not Found',
    explanation: `Checked all ${arr.length} elements; ${target} is not in the array. Return -1.`,
    codeLine: 9,
    variables: { target, result: -1, comparisons: arr.length },
    state: {
      kind: 'searching',
      values: arr,
      target,
      highlights: Object.fromEntries(arr.map((_, idx) => [idx, 'eliminated'])),
      pointers: {},
      comparisons: arr.length,
      mode: 'linear',
      banner: `${target} Not Found (-1)`,
    },
  });
  return steps;
}

export function generateBinarySearchSteps(
  input: number[],
  target: number,
  compareLinear = true
): VisualizationStep<SearchingVizState>[] {
  const arr = [...input].sort((a, b) => a - b);
  let low = 0;
  let high = arr.length - 1;
  let comparisons = 0;
  let linearIdx = 0;
  let linearDone = false;

  const makeEliminated = (l: number, h: number, extra: Record<number, ElementHighlight> = {}) => {
    const hl: Record<number, ElementHighlight> = {};
    for (let k = 0; k < arr.length; k++) {
      if (k < l || k > h) hl[k] = 'eliminated';
    }
    return { ...hl, ...extra };
  };

  const steps: VisualizationStep<SearchingVizState>[] = [
    {
      stepIndex: 0,
      title: 'Initialize Binary Search',
      explanation: `Array is sorted. Set low = 0, high = ${high}, searching for ${target}.`,
      codeLine: 5,
      variables: { low, high, target, comparisons: 0 },
      state: {
        kind: 'searching',
        values: arr,
        target,
        highlights: {},
        pointers: { low, high },
        comparisons: 0,
        mode: compareLinear ? 'compare' : 'binary',
        linearIndex: 0,
        linearComparisons: 0,
        binaryComparisons: 0,
        banner: `Search window [${low}..${high}] for ${target}`,
      },
    },
  ];

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    comparisons++;
    if (!linearDone) {
      if (arr[linearIdx] === target) linearDone = true;
      else if (linearIdx < arr.length - 1) linearIdx++;
    }

    const match = arr[mid] === target;
    steps.push({
      stepIndex: steps.length,
      title: `Probe mid = ${mid} (val = ${arr[mid]})`,
      explanation: match
        ? `arr[${mid}] == ${target}! Found in just ${comparisons} binary step(s).`
        : arr[mid] < target
        ? `arr[${mid}] (${arr[mid]}) < ${target}, so discard left half [${low}..${mid}] and set low = ${mid + 1}.`
        : `arr[${mid}] (${arr[mid]}) > ${target}, so discard right half [${mid}..${high}] and set high = ${mid - 1}.`,
      codeLine: match ? 8 : arr[mid] < target ? 9 : 10,
      variables: { low, mid, high, 'arr[mid]': arr[mid], target, comparisons },
      state: {
        kind: 'searching',
        values: arr,
        target,
        highlights: makeEliminated(low, high, { [mid]: match ? 'found' : 'active' }),
        pointers: { low, mid, high },
        comparisons,
        mode: compareLinear ? 'compare' : 'binary',
        linearIndex: linearIdx,
        linearComparisons: Math.min(arr.length, linearIdx + 1),
        binaryComparisons: comparisons,
        banner: match ? `FOUND ${target} at index ${mid}` : `mid=${mid} (${arr[mid]})`,
      },
    });

    if (match) return steps;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }

  steps.push({
    stepIndex: steps.length,
    title: 'Search Interval Empty (Not Found)',
    explanation: `low (${low}) > high (${high}). Target ${target} does not exist. Return -1.`,
    codeLine: 12,
    variables: { low, high, result: -1, comparisons },
    state: {
      kind: 'searching',
      values: arr,
      target,
      highlights: Object.fromEntries(arr.map((_, idx) => [idx, 'eliminated'])),
      pointers: {},
      comparisons,
      mode: compareLinear ? 'compare' : 'binary',
      linearIndex: arr.length - 1,
      linearComparisons: arr.length,
      binaryComparisons: comparisons,
      banner: `${target} Not Found (-1)`,
    },
  });
  return steps;
}
