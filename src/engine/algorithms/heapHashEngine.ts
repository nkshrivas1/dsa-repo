import {
  ElementHighlight,
  HashBucket,
  HashTableVizState,
  HeapVizState,
  VisualizationStep,
} from '../../types/visualization';

export function generateHeapSteps(
  initialValues: number[],
  heapType: 'max' | 'min',
  action: 'intro' | 'insert' | 'delete' | 'heapsort',
  insertVal = 95
): VisualizationStep<HeapVizState>[] {
  const arr = [...initialValues];
  const cmp = (a: number, b: number) => (heapType === 'max' ? a > b : a < b);

  // First ensure valid heap for intro/insert/delete
  function siftDown(h: number[], n: number, start: number, record: boolean, steps: VisualizationStep<HeapVizState>[], sortedSuffix = 0) {
    let i = start;
    while (true) {
      let best = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < n && cmp(h[l], h[best])) best = l;
      if (r < n && cmp(h[r], h[best])) best = r;
      if (best === i) break;
      [h[i], h[best]] = [h[best], h[i]];
      if (record) {
        const hl: Record<number, ElementHighlight> = { [i]: 'swap', [best]: 'swap' };
        for (let s = n; s < h.length; s++) hl[s] = 'sorted';
        steps.push({
          stepIndex: steps.length,
          title: `Heapify-Down: Swap [${i}] and [${best}]`,
          explanation: `Swapped ${h[best]} and ${h[i]} to restore ${heapType.toUpperCase()} Heap invariant.`,
          codeLine: 7,
          variables: { parentIdx: i, childIdx: best, swapped: `${h[i]} <-> ${h[best]}` },
          state: {
            kind: 'heap',
            heapType,
            values: [...h],
            sortedSuffixCount: sortedSuffix,
            highlights: hl,
            swapPair: [i, best],
            banner: `Sifted down: swapped ${h[best]} & ${h[i]}`,
          },
        });
      }
      i = best;
    }
  }

  // Heapify base array silently for intro/insert/delete
  if (action !== 'heapsort') {
    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
      siftDown(arr, arr.length, i, false, []);
    }
  }

  const steps: VisualizationStep<HeapVizState>[] = [
    {
      stepIndex: 0,
      title: `${heapType === 'max' ? 'Max' : 'Min'} Heap Ready`,
      explanation: `Binary ${heapType.toUpperCase()} Heap shown simultaneously as a 3D Complete Tree and Contiguous Array.`,
      codeLine: 5,
      variables: { root: arr[0] ?? 'EMPTY', size: arr.length, type: heapType },
      state: {
        kind: 'heap',
        heapType,
        values: [...arr],
        sortedSuffixCount: 0,
        highlights: { 0: 'pivot' },
        banner: `Root = ${arr[0]} (${heapType.toUpperCase()} Heap)`,
      },
    },
  ];

  if (action === 'insert') {
    arr.push(insertVal);
    let i = arr.length - 1;
    steps.push({
      stepIndex: steps.length,
      title: `Append ${insertVal} at End (Index ${i})`,
      explanation: `Added ${insertVal} at next complete-tree leaf index ${i}. Now perform Heapify-Up.`,
      codeLine: 6,
      variables: { inserted: insertVal, index: i },
      state: {
        kind: 'heap',
        heapType,
        values: [...arr],
        sortedSuffixCount: 0,
        highlights: { [i]: 'new' },
        banner: `Inserted ${insertVal} at leaf [${i}]`,
      },
    });
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (cmp(arr[i], arr[p])) {
        [arr[i], arr[p]] = [arr[p], arr[i]];
        steps.push({
          stepIndex: steps.length,
          title: `Heapify-Up: Swap [${i}] and Parent [${p}]`,
          explanation: `${arr[p]} beats parent ${arr[i]} — swap upward!`,
          codeLine: 11,
          variables: { child: i, parent: p, value: arr[p] },
          state: {
            kind: 'heap',
            heapType,
            values: [...arr],
            sortedSuffixCount: 0,
            highlights: { [p]: 'swap', [i]: 'swap' },
            swapPair: [i, p],
            banner: `Bubbled ${arr[p]} up to index ${p}`,
          },
        });
        i = p;
      } else {
        break;
      }
    }
    steps.push({
      stepIndex: steps.length,
      title: 'Heapify-Up Complete',
      explanation: `${heapType.toUpperCase()} Heap property restored!`,
      codeLine: 14,
      variables: { root: arr[0], size: arr.length },
      state: {
        kind: 'heap',
        heapType,
        values: [...arr],
        sortedSuffixCount: 0,
        highlights: { [i]: 'found' },
        banner: `Settled ${insertVal} at index ${i}`,
      },
    });
  } else if (action === 'delete' && arr.length > 0) {
    const removed = arr[0];
    const last = arr.pop()!;
    if (arr.length > 0) arr[0] = last;
    steps.push({
      stepIndex: steps.length,
      title: `Extract Root ${removed}, Move Leaf ${last} to Index 0`,
      explanation: `Removed root ${removed} and placed last leaf ${last} at index 0 to keep tree complete.`,
      codeLine: 13,
      variables: { removed, movedToRoot: last, newSize: arr.length },
      state: {
        kind: 'heap',
        heapType,
        values: [...arr],
        sortedSuffixCount: 0,
        highlights: { 0: 'compare' },
        banner: `Extracted ${removed}; root is now ${arr[0] ?? 'EMPTY'}`,
      },
    });
    if (arr.length > 0) siftDown(arr, arr.length, 0, true, steps);
  } else if (action === 'heapsort') {
    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
      siftDown(arr, arr.length, i, true, steps, 0);
    }
    steps.push({
      stepIndex: steps.length,
      title: 'Phase 1 Complete: Heap Built',
      explanation: `Array is now a valid ${heapType.toUpperCase()} Heap! Phase 2 extracts root to the end repeatedly.`,
      codeLine: 4,
      variables: { root: arr[0], size: arr.length },
      state: {
        kind: 'heap',
        heapType,
        values: [...arr],
        sortedSuffixCount: 0,
        highlights: { 0: 'pivot' },
        banner: 'Heap Built — Starting Extraction Phase',
      },
    });
    for (let end = arr.length - 1; end > 0; end--) {
      [arr[0], arr[end]] = [arr[end], arr[0]];
      const suffixCount = arr.length - end;
      const hl: Record<number, ElementHighlight> = { 0: 'swap', [end]: 'sorted' };
      for (let s = end; s < arr.length; s++) hl[s] = 'sorted';
      steps.push({
        stepIndex: steps.length,
        title: `Swap Root ${arr[end]} to Sorted Index ${end}`,
        explanation: `Locked ${arr[end]} into final sorted position [${end}] and shrank heap to size ${end}.`,
        codeLine: 5,
        variables: { lockedVal: arr[end], heapSize: end },
        state: {
          kind: 'heap',
          heapType,
          values: [...arr],
          sortedSuffixCount: suffixCount,
          highlights: hl,
          swapPair: [0, end],
          banner: `Locked ${arr[end]} @ [${end}]`,
        },
      });
      siftDown(arr, end, 0, true, steps, suffixCount);
    }
    steps.push({
      stepIndex: steps.length,
      title: 'HeapSort Complete!',
      explanation: `Sorted array: [${arr.join(', ')}] in O(n log n) time and O(1) extra space.`,
      codeLine: 8,
      variables: { sorted: arr.join(', ') },
      state: {
        kind: 'heap',
        heapType,
        values: [...arr],
        sortedSuffixCount: arr.length,
        highlights: Object.fromEntries(arr.map((_, i) => [i, 'sorted'])),
        banner: 'HeapSort Complete!',
      },
    });
  }

  return steps;
}

export function generateHashingSteps(
  keys: number[],
  strategy: HashTableVizState['strategy'],
  tableSize = 7
): VisualizationStep<HashTableVizState>[] {
  const m = Math.max(5, Math.min(tableSize, 11));
  const R = m > 5 ? 5 : 3;
  const buckets: HashBucket[] = Array.from({ length: m }, (_, i) => ({
    index: i,
    chain: [],
    occupied: false,
    highlight: 'default',
  }));
  let collisions = 0;

  const cloneBuckets = (hlMap: Record<number, ElementHighlight> = {}): HashBucket[] =>
    buckets.map((b) => ({
      ...b,
      chain: b.chain.map((c) => ({ ...c })),
      highlight: hlMap[b.index] ?? 'default',
    }));

  const steps: VisualizationStep<HashTableVizState>[] = [
    {
      stepIndex: 0,
      title: `Empty Hash Table (m = ${m}, ${strategy})`,
      explanation: `Created ${m} hash buckets (0..${m - 1}) using ${strategy} collision resolution.`,
      codeLine: 5,
      variables: { tableSize: m, strategy, collisions: 0 },
      state: {
        kind: 'hashing',
        strategy,
        tableSize: m,
        buckets: cloneBuckets(),
        probeSequence: [],
        collisions: 0,
        banner: `h(k) = k mod ${m}`,
      },
    },
  ];

  keys.forEach((key) => {
    const h1 = ((key % m) + m) % m;
    const h2 = R - (key % R);
    if (strategy === 'chaining') {
      const hadCollision = buckets[h1].chain.length > 0;
      if (hadCollision) collisions++;
      buckets[h1].chain.push({ key, highlight: 'new' });
      buckets[h1].occupied = true;
      steps.push({
        stepIndex: steps.length,
        title: `Insert ${key} -> Bucket ${h1}`,
        explanation: `h(${key}) = ${key} mod ${m} = ${h1}. ${hadCollision ? 'Collision! Appended to chain.' : 'Bucket empty, inserted.'}`,
        codeLine: 11,
        variables: { key, h1, chainLength: buckets[h1].chain.length, collisions },
        state: {
          kind: 'hashing',
          strategy,
          tableSize: m,
          buckets: cloneBuckets({ [h1]: hadCollision ? 'warning' : 'new' }),
          currentKey: key,
          hashCalculation: `${key} mod ${m} = ${h1}`,
          probeSequence: [h1],
          collisions,
          banner: `h(${key}) = ${h1} ${hadCollision ? '(Chained!)' : ''}`,
        },
      });
      buckets[h1].chain.forEach((c) => (c.highlight = 'default'));
    } else {
      const probes: number[] = [];
      let placed = -1;
      for (let i = 0; i < m; i++) {
        let idx = h1;
        if (strategy === 'linear') idx = (h1 + i) % m;
        else if (strategy === 'quadratic') idx = (h1 + i * i) % m;
        else idx = (h1 + i * h2) % m;
        probes.push(idx);
        if (!buckets[idx].occupied) {
          buckets[idx].occupied = true;
          buckets[idx].chain = [{ key, highlight: 'new' }];
          placed = idx;
          break;
        } else {
          collisions++;
        }
      }
      const formula =
        strategy === 'linear'
          ? `(${h1} + i) mod ${m}`
          : strategy === 'quadratic'
          ? `(${h1} + i²) mod ${m}`
          : `(${h1} + i×${h2}) mod ${m}`;

      const hl: Record<number, ElementHighlight> = {};
      probes.forEach((p, idx) => (hl[p] = idx === probes.length - 1 && placed !== -1 ? 'new' : 'warning'));

      steps.push({
        stepIndex: steps.length,
        title: placed !== -1 ? `Insert ${key} -> Slot ${placed}` : `Table Full for ${key}!`,
        explanation:
          placed !== -1
            ? `h(${key})=${h1}. Probe sequence [${probes.join(' → ')}] using ${formula} landed at slot ${placed}.`
            : `All probed slots [${probes.join(' → ')}] were occupied!`,
        codeLine: 6,
        variables: { key, h1, probes: probes.join('->'), placedSlot: placed, collisions },
        state: {
          kind: 'hashing',
          strategy,
          tableSize: m,
          buckets: cloneBuckets(hl),
          currentKey: key,
          hashCalculation: `${formula} -> [${probes.join(' → ')}]`,
          probeSequence: probes,
          collisions,
          banner: placed !== -1 ? `${key} probed [${probes.join('→')}] → slot ${placed}` : 'Table Full!',
        },
      });
      if (placed !== -1) buckets[placed].chain[0].highlight = 'default';
    }
  });

  return steps;
}
