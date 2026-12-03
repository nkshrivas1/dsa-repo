import { ArrayItem, ArrayVizState, VisualizationStep } from '../../types/visualization';

const toAddr = (idx: number, base = 0x1000) => `0x${(base + idx * 4).toString(16).toUpperCase()}`;

function makeItems(arr: (number | string)[], highlights: Record<number, ArrayItem['highlight']> = {}): ArrayItem[] {
  return arr.map((value, index) => ({
    id: `el-${index}-${value}`,
    value,
    index,
    address: toAddr(index),
    highlight: highlights[index] ?? 'default',
  }));
}

export function generateArrayMemorySteps(arr: number[]): VisualizationStep<ArrayVizState>[] {
  const steps: VisualizationStep<ArrayVizState>[] = [
    {
      stepIndex: 0,
      title: 'Contiguous Memory Allocation',
      explanation: `Allocated ${arr.length} contiguous 4-byte integer blocks starting at Base Address 0x1000.`,
      codeLine: 5,
      variables: { baseAddress: '0x1000', sizeofInt: 4, length: arr.length },
      state: {
        kind: 'array',
        items: makeItems(arr),
        showMemoryAddresses: true,
        banner: 'Address(arr[i]) = 0x1000 + i × 4',
      },
    },
  ];
  arr.forEach((val, i) => {
    steps.push({
      stepIndex: steps.length,
      title: `Compute Address of arr[${i}]`,
      explanation: `Address = 0x1000 + (${i} × 4) = ${toAddr(i)}. CPU reads value ${val} in O(1) directly.`,
      codeLine: 8,
      variables: { i, 'arr[i]': val, address: toAddr(i), offsetBytes: i * 4 },
      state: {
        kind: 'array',
        items: makeItems(arr, { [i]: 'active' }),
        showMemoryAddresses: true,
        pointers: { i },
        banner: `arr[${i}] @ ${toAddr(i)} = ${val}`,
      },
    });
  });
  return steps;
}

export function generateArrayTraversalSteps(arr: number[]): VisualizationStep<ArrayVizState>[] {
  const steps: VisualizationStep<ArrayVizState>[] = [
    {
      stepIndex: 0,
      title: 'Initialize Traversal',
      explanation: 'Initialize sum = 0 and loop index i = 0.',
      codeLine: 5,
      variables: { i: 0, sum: 0, n: arr.length },
      state: {
        kind: 'array',
        items: makeItems(arr),
        showMemoryAddresses: true,
        banner: 'Ready to traverse array sequentially',
      },
    },
  ];
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    const hl: Record<number, ArrayItem['highlight']> = {};
    for (let k = 0; k < i; k++) hl[k] = 'sorted';
    hl[i] = 'active';
    steps.push({
      stepIndex: steps.length,
      title: `Visit Index ${i}`,
      explanation: `Read arr[${i}] = ${arr[i]}. Running sum becomes ${sum}.`,
      codeLine: 7,
      variables: { i, 'arr[i]': arr[i], sum },
      state: {
        kind: 'array',
        items: makeItems(arr, hl),
        showMemoryAddresses: true,
        pointers: { i },
        banner: `Visited arr[${i}] = ${arr[i]} | sum = ${sum}`,
      },
    });
  }
  const doneHl: Record<number, ArrayItem['highlight']> = {};
  arr.forEach((_, idx) => (doneHl[idx] = 'found'));
  steps.push({
    stepIndex: steps.length,
    title: 'Traversal Complete',
    explanation: `Visited all ${arr.length} elements in O(n) time. Final total = ${sum}.`,
    codeLine: 10,
    variables: { sum, visited: arr.length },
    state: {
      kind: 'array',
      items: makeItems(arr, doneHl),
      showMemoryAddresses: true,
      banner: `Complete! Total Sum = ${sum}`,
    },
  });
  return steps;
}

export function generateArrayInsertionSteps(
  initialArr: number[],
  pos: number,
  val: number,
  capacity = 8
): VisualizationStep<ArrayVizState>[] {
  const safePos = Math.max(0, Math.min(pos, initialArr.length));
  const arr: (number | string)[] = [...initialArr];
  const steps: VisualizationStep<ArrayVizState>[] = [
    {
      stepIndex: 0,
      title: 'Check Capacity & Position',
      explanation: `Current size n = ${arr.length}, capacity = ${capacity}. Preparing to insert ${val} at index ${safePos}.`,
      codeLine: 5,
      variables: { n: arr.length, cap: capacity, pos: safePos, val },
      state: {
        kind: 'array',
        items: makeItems(arr),
        showMemoryAddresses: true,
        pointers: { pos: safePos },
        banner: `Insert ${val} at index ${safePos}`,
      },
    },
  ];

  if (arr.length >= capacity) {
    steps.push({
      stepIndex: 1,
      title: 'Array Overflow!',
      explanation: `Cannot insert because n (${arr.length}) == capacity (${capacity}).`,
      codeLine: 5,
      variables: { n: arr.length, cap: capacity },
      state: {
        kind: 'array',
        items: makeItems(arr, Object.fromEntries(arr.map((_, i) => [i, 'warning']))),
        showMemoryAddresses: true,
        banner: 'OVERFLOW: Array is at full capacity!',
      },
    });
    return steps;
  }

  arr.push('_');
  for (let i = initialArr.length - 1; i >= safePos; i--) {
    arr[i + 1] = arr[i];
    arr[i] = '_';
    steps.push({
      stepIndex: steps.length,
      title: `Shift arr[${i}] Right -> arr[${i + 1}]`,
      explanation: `Copy ${arr[i + 1]} from index ${i} to index ${i + 1} so we don't overwrite it.`,
      codeLine: 7,
      variables: { i, movedValue: arr[i + 1], pos: safePos },
      state: {
        kind: 'array',
        items: makeItems(arr, { [i + 1]: 'swap', [i]: 'compare' }),
        showMemoryAddresses: true,
        pointers: { i, pos: safePos },
        banner: `Shifted ${arr[i + 1]} right to index ${i + 1}`,
      },
    });
  }

  arr[safePos] = val;
  steps.push({
    stepIndex: steps.length,
    title: `Place ${val} at Index ${safePos}`,
    explanation: `Write ${val} into opened slot arr[${safePos}] and increment n to ${arr.length}.`,
    codeLine: 9,
    variables: { pos: safePos, val, n: arr.length },
    state: {
      kind: 'array',
      items: makeItems(arr, { [safePos]: 'new' }),
      showMemoryAddresses: true,
      pointers: { pos: safePos },
      banner: `Inserted ${val} at arr[${safePos}]!`,
    },
  });
  return steps;
}

export function generateArrayDeletionSteps(initialArr: number[], pos: number): VisualizationStep<ArrayVizState>[] {
  if (initialArr.length === 0) {
    return [
      {
        stepIndex: 0,
        title: 'Array Underflow',
        explanation: 'Array is empty (n = 0). Nothing to delete.',
        codeLine: 5,
        variables: { n: 0 },
        state: { kind: 'array', items: [], banner: 'UNDERFLOW: Empty array' },
      },
    ];
  }
  const safePos = Math.max(0, Math.min(pos, initialArr.length - 1));
  const arr: (number | string)[] = [...initialArr];
  const removed = arr[safePos];

  const steps: VisualizationStep<ArrayVizState>[] = [
    {
      stepIndex: 0,
      title: `Target arr[${safePos}] = ${removed}`,
      explanation: `Locate element ${removed} at index ${safePos} for removal.`,
      codeLine: 5,
      variables: { pos: safePos, target: removed, n: arr.length },
      state: {
        kind: 'array',
        items: makeItems(arr, { [safePos]: 'deleted' }),
        showMemoryAddresses: true,
        pointers: { pos: safePos },
        banner: `Removing arr[${safePos}] = ${removed}`,
      },
    },
  ];

  for (let i = safePos; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
    steps.push({
      stepIndex: steps.length,
      title: `Shift arr[${i + 1}] Left -> arr[${i}]`,
      explanation: `Copy ${arr[i]} left from index ${i + 1} into index ${i} to close the gap.`,
      codeLine: 7,
      variables: { i, shiftedVal: arr[i], n: arr.length },
      state: {
        kind: 'array',
        items: makeItems(arr, { [i]: 'swap', [i + 1]: 'compare' }),
        showMemoryAddresses: true,
        pointers: { i },
        banner: `Shifted ${arr[i]} left to index ${i}`,
      },
    });
  }

  arr.pop();
  steps.push({
    stepIndex: steps.length,
    title: 'Decrement Logical Size n',
    explanation: `Deletion complete. Array now has ${arr.length} elements.`,
    codeLine: 9,
    variables: { removed, newSize: arr.length },
    state: {
      kind: 'array',
      items: makeItems(arr, Object.fromEntries(arr.map((_, idx) => [idx, 'sorted']))),
      showMemoryAddresses: true,
      banner: `Deleted ${removed}. New size n = ${arr.length}`,
    },
  });
  return steps;
}

export function generateArrayMergeSteps(aInput: number[], bInput: number[]): VisualizationStep<ArrayVizState>[] {
  const A = [...aInput].sort((x, y) => x - y);
  const B = [...bInput].sort((x, y) => x - y);
  const merged: number[] = [];
  let i = 0;
  let j = 0;

  const steps: VisualizationStep<ArrayVizState>[] = [
    {
      stepIndex: 0,
      title: 'Initialize Two Pointers',
      explanation: `Start with sorted arrays A (size ${A.length}) and B (size ${B.length}), pointers i=0, j=0.`,
      codeLine: 6,
      variables: { i, j, mergedLen: 0 },
      state: {
        kind: 'array',
        items: makeItems(A, { 0: 'active' }),
        secondaryItems: makeItems(B, { 0: 'active' }),
        mergedItems: [],
        banner: 'Compare A[i] and B[j], pick the smaller element',
      },
    },
  ];

  while (i < A.length && j < B.length) {
    const pickA = A[i] <= B[j];
    const picked = pickA ? A[i] : B[j];
    merged.push(picked);
    steps.push({
      stepIndex: steps.length,
      title: `Compare A[${i}]=${A[i]} vs B[${j}]=${B[j]}`,
      explanation: `${picked} is smaller (or equal), so append ${picked} to C and advance ${pickA ? 'i' : 'j'}.`,
      codeLine: pickA ? 8 : 9,
      variables: { i, j, 'A[i]': A[i], 'B[j]': B[j], picked },
      state: {
        kind: 'array',
        items: makeItems(A, i < A.length ? { [i]: pickA ? 'found' : 'compare' } : {}),
        secondaryItems: makeItems(B, j < B.length ? { [j]: !pickA ? 'found' : 'compare' } : {}),
        mergedItems: makeItems(merged, { [merged.length - 1]: 'new' }),
        banner: `Picked ${picked} from ${pickA ? 'Array A' : 'Array B'}`,
      },
    });
    if (pickA) i++;
    else j++;
  }

  while (i < A.length) {
    merged.push(A[i]);
    steps.push({
      stepIndex: steps.length,
      title: `Copy Remaining A[${i}]`,
      explanation: `Array B finished; copy leftover A[${i}] = ${A[i]} into C.`,
      codeLine: 11,
      variables: { i, copied: A[i] },
      state: {
        kind: 'array',
        items: makeItems(A, { [i]: 'found' }),
        secondaryItems: makeItems(B),
        mergedItems: makeItems(merged, { [merged.length - 1]: 'new' }),
        banner: `Copied leftover ${A[i]} from A`,
      },
    });
    i++;
  }

  while (j < B.length) {
    merged.push(B[j]);
    steps.push({
      stepIndex: steps.length,
      title: `Copy Remaining B[${j}]`,
      explanation: `Array A finished; copy leftover B[${j}] = ${B[j]} into C.`,
      codeLine: 12,
      variables: { j, copied: B[j] },
      state: {
        kind: 'array',
        items: makeItems(A),
        secondaryItems: makeItems(B, { [j]: 'found' }),
        mergedItems: makeItems(merged, { [merged.length - 1]: 'new' }),
        banner: `Copied leftover ${B[j]} from B`,
      },
    });
    j++;
  }

  steps.push({
    stepIndex: steps.length,
    title: 'Merge Complete',
    explanation: `Merged ${merged.length} sorted elements in O(n + m) time.`,
    codeLine: 13,
    variables: { totalElements: merged.length },
    state: {
      kind: 'array',
      items: makeItems(A),
      secondaryItems: makeItems(B),
      mergedItems: makeItems(merged, Object.fromEntries(merged.map((_, idx) => [idx, 'sorted']))),
      banner: `Merged Result: [${merged.join(', ')}]`,
    },
  });

  return steps;
}
