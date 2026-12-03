import { ElementHighlight, SortingVizState, VisualizationStep } from '../../types/visualization';

export function generateBubbleSortSteps(input: number[]): VisualizationStep<SortingVizState>[] {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedSet = new Set<number>();

  const makeHl = (extra: Record<number, ElementHighlight> = {}) => {
    const hl: Record<number, ElementHighlight> = {};
    sortedSet.forEach((idx) => (hl[idx] = 'sorted'));
    return { ...hl, ...extra };
  };

  const steps: VisualizationStep<SortingVizState>[] = [
    {
      stepIndex: 0,
      title: 'Start Bubble Sort',
      explanation: `Ready to sort ${n} elements by comparing adjacent pairs and bubbling the largest value right on each pass.`,
      codeLine: 5,
      variables: { n, comparisons: 0, swaps: 0 },
      state: { kind: 'sorting', values: [...arr], highlights: {}, comparisons: 0, swaps: 0, banner: 'Initial Array' },
    },
  ];

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      steps.push({
        stepIndex: steps.length,
        title: `Pass ${i + 1}: Compare [${j}] and [${j + 1}]`,
        explanation: `Compare arr[${j}] = ${arr[j]} with arr[${j + 1}] = ${arr[j + 1]}.`,
        codeLine: 9,
        variables: { i, j, 'arr[j]': arr[j], 'arr[j+1]': arr[j + 1], comparisons, swaps },
        state: {
          kind: 'sorting',
          values: [...arr],
          highlights: makeHl({ [j]: 'compare', [j + 1]: 'compare' }),
          pointers: { j },
          comparisons,
          swaps,
          banner: `Comparing ${arr[j]} and ${arr[j + 1]}`,
        },
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        swapped = true;
        steps.push({
          stepIndex: steps.length,
          title: `Swap ${arr[j + 1]} and ${arr[j]}`,
          explanation: `${arr[j + 1]} > ${arr[j]}, so swap them to bubble the larger value right.`,
          codeLine: 10,
          variables: { i, j, swapped: 'true', comparisons, swaps },
          state: {
            kind: 'sorting',
            values: [...arr],
            highlights: makeHl({ [j]: 'swap', [j + 1]: 'swap' }),
            pointers: { j },
            comparisons,
            swaps,
            banner: `Swapped indices ${j} & ${j + 1}`,
          },
        });
      }
    }
    sortedSet.add(n - 1 - i);
    if (!swapped) {
      for (let k = 0; k < n; k++) sortedSet.add(k);
      steps.push({
        stepIndex: steps.length,
        title: 'Early Exit (Already Sorted)',
        explanation: `Zero swaps occurred in Pass ${i + 1}. Array is completely sorted!`,
        codeLine: 14,
        variables: { i, swapped: 'false', comparisons, swaps },
        state: {
          kind: 'sorting',
          values: [...arr],
          highlights: makeHl(),
          comparisons,
          swaps,
          banner: 'Early Exit — Sorted!',
        },
      });
      return steps;
    }
  }
  for (let k = 0; k < n; k++) sortedSet.add(k);
  steps.push({
    stepIndex: steps.length,
    title: 'Bubble Sort Complete',
    explanation: `Sorted in ${comparisons} comparisons and ${swaps} swaps.`,
    codeLine: 16,
    variables: { comparisons, swaps },
    state: { kind: 'sorting', values: [...arr], highlights: makeHl(), comparisons, swaps, banner: 'Sorted!' },
  });
  return steps;
}

export function generateInsertionSortSteps(input: number[]): VisualizationStep<SortingVizState>[] {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  const prefixSorted = (end: number, extra: Record<number, ElementHighlight> = {}) => {
    const hl: Record<number, ElementHighlight> = {};
    for (let k = 0; k <= end; k++) hl[k] = 'sorted';
    return { ...hl, ...extra };
  };

  const steps: VisualizationStep<SortingVizState>[] = [
    {
      stepIndex: 0,
      title: 'Start Insertion Sort',
      explanation: 'Index 0 is trivially sorted. Pick each next key and slide it left into order.',
      codeLine: 4,
      variables: { n, comparisons: 0, swaps: 0 },
      state: {
        kind: 'sorting',
        values: [...arr],
        highlights: { 0: 'sorted' },
        comparisons: 0,
        swaps: 0,
        banner: 'Prefix [0..0] is sorted',
      },
    },
  ];

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    steps.push({
      stepIndex: steps.length,
      title: `Pick Key = ${key} (index ${i})`,
      explanation: `Extract key = arr[${i}] = ${key} and insert it into sorted prefix [0..${i - 1}].`,
      codeLine: 6,
      variables: { i, key, j, comparisons, swaps },
      state: {
        kind: 'sorting',
        values: [...arr],
        highlights: prefixSorted(i - 1, { [i]: 'pivot' }),
        pointers: { i, j },
        comparisons,
        swaps,
        banner: `Key = ${key}`,
      },
    });

    while (j >= 0 && arr[j] > key) {
      comparisons++;
      arr[j + 1] = arr[j];
      swaps++;
      steps.push({
        stepIndex: steps.length,
        title: `Shift ${arr[j]} Right`,
        explanation: `arr[${j}] (${arr[j]}) > key (${key}), shift arr[${j}] right to index ${j + 1}.`,
        codeLine: 9,
        variables: { i, key, j, comparisons, swaps },
        state: {
          kind: 'sorting',
          values: [...arr],
          highlights: prefixSorted(i, { [j]: 'compare', [j + 1]: 'swap' }),
          pointers: { j },
          comparisons,
          swaps,
          banner: `Shifted ${arr[j]} -> index ${j + 1}`,
        },
      });
      j--;
    }
    if (j >= 0) comparisons++;
    arr[j + 1] = key;
    steps.push({
      stepIndex: steps.length,
      title: `Insert Key ${key} at Index ${j + 1}`,
      explanation: `Place key ${key} into slot ${j + 1}. Prefix [0..${i}] is now sorted.`,
      codeLine: 12,
      variables: { key, insertedAt: j + 1, comparisons, swaps },
      state: {
        kind: 'sorting',
        values: [...arr],
        highlights: prefixSorted(i, { [j + 1]: 'new' }),
        pointers: { i },
        comparisons,
        swaps,
        banner: `Placed ${key} at index ${j + 1}`,
      },
    });
  }

  steps.push({
    stepIndex: steps.length,
    title: 'Insertion Sort Complete',
    explanation: `All ${n} elements sorted with ${comparisons} comparisons and ${swaps} shifts.`,
    codeLine: 14,
    variables: { comparisons, swaps },
    state: {
      kind: 'sorting',
      values: [...arr],
      highlights: prefixSorted(n - 1),
      comparisons,
      swaps,
      banner: 'Sorted!',
    },
  });
  return steps;
}

export function generateSelectionSortSteps(input: number[]): VisualizationStep<SortingVizState>[] {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  const makeHl = (sortedEnd: number, extra: Record<number, ElementHighlight> = {}) => {
    const hl: Record<number, ElementHighlight> = {};
    for (let k = 0; k < sortedEnd; k++) hl[k] = 'sorted';
    return { ...hl, ...extra };
  };

  const steps: VisualizationStep<SortingVizState>[] = [
    {
      stepIndex: 0,
      title: 'Start Selection Sort',
      explanation: 'Repeatedly find the smallest element in the unsorted suffix and swap it into position i.',
      codeLine: 5,
      variables: { n, comparisons: 0, swaps: 0 },
      state: { kind: 'sorting', values: [...arr], highlights: {}, comparisons: 0, swaps: 0, banner: 'Initial Array' },
    },
  ];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({
      stepIndex: steps.length,
      title: `Pass ${i + 1}: Assume minIdx = ${i}`,
      explanation: `Start scanning from index ${i} with initial minimum ${arr[minIdx]}.`,
      codeLine: 7,
      variables: { i, minIdx, minVal: arr[minIdx], comparisons, swaps },
      state: {
        kind: 'sorting',
        values: [...arr],
        highlights: makeHl(i, { [minIdx]: 'pivot' }),
        pointers: { i, minIdx },
        comparisons,
        swaps,
        banner: `minIdx = ${minIdx} (${arr[minIdx]})`,
      },
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      const isSmaller = arr[j] < arr[minIdx];
      if (isSmaller) minIdx = j;
      steps.push({
        stepIndex: steps.length,
        title: `Check arr[${j}] = ${arr[j]}`,
        explanation: isSmaller
          ? `Found smaller value ${arr[j]}! Update minIdx = ${j}.`
          : `${arr[j]} >= current min ${arr[minIdx]}, keep minIdx = ${minIdx}.`,
        codeLine: isSmaller ? 10 : 9,
        variables: { i, j, minIdx, minVal: arr[minIdx], comparisons, swaps },
        state: {
          kind: 'sorting',
          values: [...arr],
          highlights: makeHl(i, { [minIdx]: 'pivot', [j]: isSmaller ? 'found' : 'compare' }),
          pointers: { i, j, minIdx },
          comparisons,
          swaps,
          banner: `Current min = ${arr[minIdx]} @ ${minIdx}`,
        },
      });
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;
      steps.push({
        stepIndex: steps.length,
        title: `Swap arr[${i}] and arr[${minIdx}]`,
        explanation: `Place minimum ${arr[i]} into its final sorted index ${i}.`,
        codeLine: 13,
        variables: { i, minIdx, placedVal: arr[i], comparisons, swaps },
        state: {
          kind: 'sorting',
          values: [...arr],
          highlights: makeHl(i, { [i]: 'swap', [minIdx]: 'swap' }),
          pointers: { i },
          comparisons,
          swaps,
          banner: `Swapped ${arr[i]} into index ${i}`,
        },
      });
    }
  }

  steps.push({
    stepIndex: steps.length,
    title: 'Selection Sort Complete',
    explanation: `Sorted with ${comparisons} comparisons and only ${swaps} swaps!`,
    codeLine: 15,
    variables: { comparisons, swaps },
    state: {
      kind: 'sorting',
      values: [...arr],
      highlights: makeHl(n),
      comparisons,
      swaps,
      banner: 'Sorted!',
    },
  });
  return steps;
}

export function generateMergeSortSteps(input: number[]): VisualizationStep<SortingVizState>[] {
  const arr = [...input];
  let comparisons = 0;
  let swaps = 0;
  const steps: VisualizationStep<SortingVizState>[] = [
    {
      stepIndex: 0,
      title: 'Start Merge Sort',
      explanation: `Divide array of ${arr.length} elements recursively into halves, then merge sorted subarrays.`,
      codeLine: 14,
      variables: { n: arr.length, comparisons: 0 },
      state: { kind: 'sorting', values: [...arr], highlights: {}, comparisons: 0, swaps: 0, banner: 'Initial Array' },
    },
  ];

  function sort(l: number, r: number) {
    if (l >= r) return;
    const m = l + Math.floor((r - l) / 2);
    const splitHl: Record<number, ElementHighlight> = {};
    for (let k = l; k <= m; k++) splitHl[k] = 'active';
    for (let k = m + 1; k <= r; k++) splitHl[k] = 'compare';
    steps.push({
      stepIndex: steps.length,
      title: `Divide [${l}..${r}] at mid=${m}`,
      explanation: `Split subarray [${l}..${r}] into left [${l}..${m}] and right [${m + 1}..${r}].`,
      codeLine: 16,
      variables: { left: l, mid: m, right: r },
      state: {
        kind: 'sorting',
        values: [...arr],
        highlights: splitHl,
        subarrayRange: [l, r],
        comparisons,
        swaps,
        banner: `Divide [${l}..${m}] & [${m + 1}..${r}]`,
      },
    });

    sort(l, m);
    sort(m + 1, r);

    const tmp: number[] = [];
    let i = l;
    let j = m + 1;
    while (i <= m && j <= r) {
      comparisons++;
      if (arr[i] <= arr[j]) tmp.push(arr[i++]);
      else tmp.push(arr[j++]);
    }
    while (i <= m) tmp.push(arr[i++]);
    while (j <= r) tmp.push(arr[j++]);

    for (let k = 0; k < tmp.length; k++) {
      arr[l + k] = tmp[k];
      swaps++;
    }
    const mergedHl: Record<number, ElementHighlight> = {};
    for (let k = l; k <= r; k++) mergedHl[k] = 'sorted';
    steps.push({
      stepIndex: steps.length,
      title: `Merge [${l}..${m}] + [${m + 1}..${r}]`,
      explanation: `Merged sorted subarray [${l}..${r}] -> [${tmp.join(', ')}].`,
      codeLine: 11,
      variables: { left: l, right: r, comparisons, writes: swaps },
      state: {
        kind: 'sorting',
        values: [...arr],
        highlights: mergedHl,
        subarrayRange: [l, r],
        auxArray: tmp,
        comparisons,
        swaps,
        banner: `Merged [${l}..${r}]`,
      },
    });
  }

  sort(0, arr.length - 1);
  steps.push({
    stepIndex: steps.length,
    title: 'Merge Sort Complete',
    explanation: `Guaranteed O(n log n) complete with ${comparisons} comparisons.`,
    codeLine: 19,
    variables: { comparisons, writes: swaps },
    state: {
      kind: 'sorting',
      values: [...arr],
      highlights: Object.fromEntries(arr.map((_, idx) => [idx, 'sorted'])),
      comparisons,
      swaps,
      banner: 'Sorted!',
    },
  });
  return steps;
}

export function generateQuickSortSteps(input: number[]): VisualizationStep<SortingVizState>[] {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const fixedPivots = new Set<number>();

  const makeHl = (extra: Record<number, ElementHighlight> = {}) => {
    const hl: Record<number, ElementHighlight> = {};
    fixedPivots.forEach((p) => (hl[p] = 'sorted'));
    return { ...hl, ...extra };
  };

  const steps: VisualizationStep<SortingVizState>[] = [
    {
      stepIndex: 0,
      title: 'Start Quick Sort',
      explanation: 'Pick a pivot, partition smaller values left and larger values right, then recurse.',
      codeLine: 14,
      variables: { n, comparisons: 0, swaps: 0 },
      state: { kind: 'sorting', values: [...arr], highlights: {}, comparisons: 0, swaps: 0, banner: 'Initial Array' },
    },
  ];

  function qs(low: number, high: number) {
    if (low > high) return;
    if (low === high) {
      fixedPivots.add(low);
      return;
    }
    const pivot = arr[high];
    let i = low - 1;
    steps.push({
      stepIndex: steps.length,
      title: `Partition [${low}..${high}] with Pivot = ${pivot}`,
      explanation: `Selected arr[${high}] = ${pivot} as pivot for subarray [${low}..${high}].`,
      codeLine: 6,
      variables: { low, high, pivot, i, comparisons, swaps },
      state: {
        kind: 'sorting',
        values: [...arr],
        highlights: makeHl({ [high]: 'pivot' }),
        subarrayRange: [low, high],
        pointers: { pivot: high },
        comparisons,
        swaps,
        banner: `Pivot = ${pivot} @ index ${high}`,
      },
    });

    for (let j = low; j < high; j++) {
      comparisons++;
      const le = arr[j] <= pivot;
      steps.push({
        stepIndex: steps.length,
        title: `Compare arr[${j}]=${arr[j]} <= Pivot(${pivot})`,
        explanation: le
          ? `${arr[j]} <= ${pivot}: advance i to ${i + 1} and swap with arr[${j}].`
          : `${arr[j]} > ${pivot}: stays in right partition.`,
        codeLine: 8,
        variables: { low, high, j, i, pivot, comparisons, swaps },
        state: {
          kind: 'sorting',
          values: [...arr],
          highlights: makeHl({ [high]: 'pivot', [j]: le ? 'found' : 'compare' }),
          subarrayRange: [low, high],
          pointers: { j, pivot: high },
          comparisons,
          swaps,
          banner: `${arr[j]} ${le ? '<=' : '>'} ${pivot}`,
        },
      });
      if (le) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps++;
          steps.push({
            stepIndex: steps.length,
            title: `Swap arr[${i}] and arr[${j}]`,
            explanation: `Moved ${arr[i]} into left partition boundary i = ${i}.`,
            codeLine: 8,
            variables: { i, j, pivot, comparisons, swaps },
            state: {
              kind: 'sorting',
              values: [...arr],
              highlights: makeHl({ [high]: 'pivot', [i]: 'swap', [j]: 'swap' }),
              subarrayRange: [low, high],
              pointers: { i, j, pivot: high },
              comparisons,
              swaps,
              banner: `Swapped [${i}] & [${j}]`,
            },
          });
        }
      }
    }

    const pIdx = i + 1;
    if (pIdx !== high) {
      [arr[pIdx], arr[high]] = [arr[high], arr[pIdx]];
      swaps++;
    }
    fixedPivots.add(pIdx);
    steps.push({
      stepIndex: steps.length,
      title: `Place Pivot ${pivot} at Final Index ${pIdx}`,
      explanation: `Pivot ${pivot} is now in its final sorted position at index ${pIdx}!`,
      codeLine: 10,
      variables: { pivotIndex: pIdx, pivot, comparisons, swaps },
      state: {
        kind: 'sorting',
        values: [...arr],
        highlights: makeHl({ [pIdx]: 'sorted' }),
        pointers: { p: pIdx },
        comparisons,
        swaps,
        banner: `Pivot ${pivot} locked at index ${pIdx}`,
      },
    });

    qs(low, pIdx - 1);
    qs(pIdx + 1, high);
  }

  qs(0, n - 1);
  steps.push({
    stepIndex: steps.length,
    title: 'Quick Sort Complete',
    explanation: `All ${n} elements sorted in ${comparisons} comparisons and ${swaps} swaps.`,
    codeLine: 19,
    variables: { comparisons, swaps },
    state: {
      kind: 'sorting',
      values: [...arr],
      highlights: Object.fromEntries(arr.map((_, idx) => [idx, 'sorted'])),
      comparisons,
      swaps,
      banner: 'Sorted!',
    },
  });
  return steps;
}
