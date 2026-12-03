import { LinkedListNodeViz, LinkedListVizState, VisualizationStep } from '../../types/visualization';

const HEX_ADDRS = ['0x20A4', '0x3F10', '0x18C8', '0x4D20', '0x5904', '0x71E8', '0x6B40'];

function buildNodes(
  values: (number | string)[],
  variant: LinkedListVizState['variant'],
  highlights: Record<number, LinkedListNodeViz['highlight']> = {}
): LinkedListNodeViz[] {
  const isHeader = variant === 'header-grounded' || variant === 'header-circular';
  const isCircular = variant === 'header-circular' || variant === 'circular';
  const isDoubly = variant === 'doubly';

  return values.map((val, i) => {
    const addr = HEX_ADDRS[i % HEX_ADDRS.length];
    const nextIdx = i < values.length - 1 ? i + 1 : isCircular ? 0 : null;
    const prevIdx = isDoubly && i > 0 ? i - 1 : null;
    return {
      id: `ll-${i}`,
      value: val,
      address: addr,
      nextAddress: nextIdx !== null ? HEX_ADDRS[nextIdx % HEX_ADDRS.length] : null,
      prevAddress: prevIdx !== null ? HEX_ADDRS[prevIdx % HEX_ADDRS.length] : null,
      highlight: highlights[i] ?? 'default',
      isHeader: isHeader && i === 0,
      roleLabel: isHeader && i === 0 ? 'HEADER' : undefined,
    };
  });
}

export function generateLinkedListMemorySteps(values: number[]): VisualizationStep<LinkedListVizState>[] {
  const nodes = buildNodes(values, 'singly');
  const steps: VisualizationStep<LinkedListVizState>[] = [
    {
      stepIndex: 0,
      title: 'Dynamic Heap Allocation',
      explanation: `Allocated ${values.length} non-contiguous nodes in heap memory. Notice their scattered hex addresses!`,
      codeLine: 11,
      variables: { headAddress: nodes[0]?.address ?? 'NULL', nodeCount: values.length },
      state: {
        kind: 'linked-list',
        variant: 'singly',
        nodes,
        headId: nodes[0]?.id ?? null,
        pointers: { HEAD: nodes[0]?.id ?? null },
        banner: 'Scattered Heap Addresses Connected by Pointers',
      },
    },
  ];

  nodes.forEach((node, i) => {
    steps.push({
      stepIndex: steps.length,
      title: `Inspect Node ${i} @ ${node.address}`,
      explanation: `Node stores data = ${node.value} and next = ${node.nextAddress ?? 'nullptr'}.`,
      codeLine: 12 + Math.min(i, 2),
      variables: { data: node.value, address: node.address, next: node.nextAddress ?? 'NULL' },
      state: {
        kind: 'linked-list',
        variant: 'singly',
        nodes: buildNodes(values, 'singly', { [i]: 'active' }),
        headId: nodes[0]?.id ?? null,
        activeNodeId: node.id,
        pointers: { HEAD: nodes[0]?.id ?? null, curr: node.id },
        banner: `Node[${i}]: data=${node.value}, next=${node.nextAddress ?? 'NULL'}`,
      },
    });
  });

  return steps;
}

export function generateLinkedListTraversalSteps(values: number[]): VisualizationStep<LinkedListVizState>[] {
  const nodes = buildNodes(values, 'singly');
  const steps: VisualizationStep<LinkedListVizState>[] = [
    {
      stepIndex: 0,
      title: 'Set curr = head',
      explanation: 'Keep HEAD anchored at the first node and move a temporary pointer curr.',
      codeLine: 10,
      variables: { curr: nodes[0]?.address ?? 'NULL' },
      state: {
        kind: 'linked-list',
        variant: 'singly',
        nodes,
        headId: nodes[0]?.id ?? null,
        pointers: { HEAD: nodes[0]?.id ?? null, curr: nodes[0]?.id ?? null },
        banner: 'curr = head',
      },
    },
  ];

  nodes.forEach((n, i) => {
    const hl: Record<number, LinkedListNodeViz['highlight']> = {};
    for (let k = 0; k < i; k++) hl[k] = 'sorted';
    hl[i] = 'active';
    steps.push({
      stepIndex: steps.length,
      title: `Visit Node (${n.value})`,
      explanation: `curr is at ${n.address}. Read data = ${n.value}, then advance curr = curr->next (${n.nextAddress ?? 'NULL'}).`,
      codeLine: 12,
      variables: { currData: n.value, currAddr: n.address, nextAddr: n.nextAddress ?? 'NULL' },
      state: {
        kind: 'linked-list',
        variant: 'singly',
        nodes: buildNodes(values, 'singly', hl),
        headId: nodes[0]?.id ?? null,
        activeNodeId: n.id,
        pointers: { HEAD: nodes[0]?.id ?? null, curr: n.id },
        banner: `Output: ${values.slice(0, i + 1).join(' -> ')}`,
      },
    });
  });

  steps.push({
    stepIndex: steps.length,
    title: 'Reached NULL — Traversal Done',
    explanation: 'curr became nullptr, ending the while loop cleanly.',
    codeLine: 15,
    variables: { curr: 'NULL' },
    state: {
      kind: 'linked-list',
      variant: 'singly',
      nodes: buildNodes(values, 'singly', Object.fromEntries(values.map((_, idx) => [idx, 'found']))),
      headId: nodes[0]?.id ?? null,
      pointers: { HEAD: nodes[0]?.id ?? null },
      banner: `Complete: ${values.join(' -> ')} -> NULL`,
    },
  });
  return steps;
}

export function generateLinkedListInsertSteps(
  values: number[],
  pos: number,
  val: number
): VisualizationStep<LinkedListVizState>[] {
  const safePos = Math.max(0, Math.min(pos, values.length));
  const steps: VisualizationStep<LinkedListVizState>[] = [
    {
      stepIndex: 0,
      title: `Allocate newNode(${val})`,
      explanation: `Created new node with value ${val} in heap memory; target insert position = ${safePos}.`,
      codeLine: 10,
      variables: { val, pos: safePos },
      state: {
        kind: 'linked-list',
        variant: 'singly',
        nodes: buildNodes(values, 'singly'),
        headId: 'll-0',
        pointers: { HEAD: 'll-0' },
        banner: `Preparing to insert ${val} at position ${safePos}`,
      },
    },
  ];

  if (safePos > 0) {
    for (let i = 0; i < safePos; i++) {
      steps.push({
        stepIndex: steps.length,
        title: `Traverse to Predecessor (${i}/${safePos - 1})`,
        explanation: `Walk prev pointer to position ${i} (value ${values[i]}).`,
        codeLine: 17,
        variables: { i, prevVal: values[i] },
        state: {
          kind: 'linked-list',
          variant: 'singly',
          nodes: buildNodes(values, 'singly', { [i]: 'active' }),
          headId: 'll-0',
          pointers: { HEAD: 'll-0', prev: `ll-${i}` },
          banner: `prev at node ${values[i]}`,
        },
      });
    }
  }

  const nextArr = [...values.slice(0, safePos), val, ...values.slice(safePos)];
  steps.push({
    stepIndex: steps.length,
    title: 'Rewire Pointers & Attach Node',
    explanation:
      safePos === 0
        ? `Set newNode->next = head, then update head = newNode (${val}). O(1) insertion!`
        : `Step 1: newNode->next = prev->next. Step 2: prev->next = newNode (${val}).`,
    codeLine: safePos === 0 ? 12 : 19,
    variables: { inserted: val, pos: safePos, newLength: nextArr.length },
    state: {
      kind: 'linked-list',
      variant: 'singly',
      nodes: buildNodes(nextArr, 'singly', { [safePos]: 'new' }),
      headId: 'll-0',
      activeNodeId: `ll-${safePos}`,
      pointers: { HEAD: 'll-0', newNode: `ll-${safePos}` },
      banner: `Inserted ${val} at position ${safePos}`,
    },
  });

  return steps;
}

export function generateLinkedListDeleteSteps(values: number[], pos: number): VisualizationStep<LinkedListVizState>[] {
  if (values.length === 0) return [];
  const safePos = Math.max(0, Math.min(pos, values.length - 1));
  const targetVal = values[safePos];

  const steps: VisualizationStep<LinkedListVizState>[] = [
    {
      stepIndex: 0,
      title: `Locate Node at Pos ${safePos}`,
      explanation: `Target node to delete has value ${targetVal}.`,
      codeLine: 11,
      variables: { pos: safePos, target: targetVal },
      state: {
        kind: 'linked-list',
        variant: 'singly',
        nodes: buildNodes(values, 'singly', { [safePos]: 'deleted' }),
        headId: 'll-0',
        pointers: { HEAD: 'll-0', target: `ll-${safePos}` },
        banner: `Targeting node ${targetVal} for deletion`,
      },
    },
  ];

  const after = values.filter((_, idx) => idx !== safePos);
  steps.push({
    stepIndex: steps.length,
    title: 'Bypass & Free Target Node',
    explanation:
      safePos === 0
        ? `Moved head = head->next and deleted old head (${targetVal}).`
        : `Updated prev->next = target->next and freed node (${targetVal}).`,
    codeLine: safePos === 0 ? 13 : 20,
    variables: { deleted: targetVal, newLength: after.length },
    state: {
      kind: 'linked-list',
      variant: 'singly',
      nodes: buildNodes(after, 'singly', Object.fromEntries(after.map((_, idx) => [idx, 'sorted']))),
      headId: after.length ? 'll-0' : null,
      pointers: { HEAD: after.length ? 'll-0' : null },
      banner: `Deleted ${targetVal}. Chain preserved!`,
    },
  });
  return steps;
}

export function generateHeaderLinkedListSteps(
  values: number[],
  circular: boolean
): VisualizationStep<LinkedListVizState>[] {
  const variant = circular ? 'header-circular' : 'header-grounded';
  const withHeader = [values.length, ...values];
  const nodes = buildNodes(withHeader, variant);
  const steps: VisualizationStep<LinkedListVizState>[] = [
    {
      stepIndex: 0,
      title: circular ? 'Circular Header Linked List' : 'Grounded Header Linked List',
      explanation: circular
        ? `HEADER node stores metadata (count=${values.length}). Last node points back to HEADER.`
        : `HEADER node stores metadata (count=${values.length}). Last node points to NULL.`,
      codeLine: 10,
      variables: { countMetadata: values.length, type: circular ? 'Circular' : 'Grounded' },
      state: {
        kind: 'linked-list',
        variant,
        nodes: buildNodes(withHeader, variant, { 0: 'pivot' }),
        headId: 'll-0',
        pointers: { HEADER: 'll-0' },
        banner: circular ? 'Last->next loops back to HEADER' : 'Last->next terminates at NULL',
      },
    },
  ];

  for (let i = 1; i < withHeader.length; i++) {
    steps.push({
      stepIndex: steps.length,
      title: `Visit Data Node ${withHeader[i]}`,
      explanation: `curr = ${nodes[i].address} (data=${withHeader[i]}). Next is ${nodes[i].nextAddress ?? 'NULL'}.`,
      codeLine: 13,
      variables: { currData: withHeader[i], next: nodes[i].nextAddress ?? 'NULL' },
      state: {
        kind: 'linked-list',
        variant,
        nodes: buildNodes(withHeader, variant, { 0: 'pivot', [i]: 'active' }),
        headId: 'll-0',
        activeNodeId: `ll-${i}`,
        pointers: { HEADER: 'll-0', curr: `ll-${i}` },
        banner: `Visiting ${withHeader[i]}`,
      },
    });
  }
  return steps;
}

export function generateDoublyLinkedListSteps(
  values: number[],
  direction: 'forward' | 'backward' | 'insert',
  insertVal = 25
): VisualizationStep<LinkedListVizState>[] {
  const steps: VisualizationStep<LinkedListVizState>[] = [];
  if (direction === 'insert' && values.length >= 2) {
    steps.push({
      stepIndex: 0,
      title: `Prepare Doubly Insertion (${insertVal})`,
      explanation: `Insert ${insertVal} after node ${values[0]} (before node ${values[1]}). Need 4 pointer updates!`,
      codeLine: 12,
      variables: { A: values[0], B: values[1], newNode: insertVal },
      state: {
        kind: 'linked-list',
        variant: 'doubly',
        nodes: buildNodes(values, 'doubly', { 0: 'active', 1: 'compare' }),
        headId: 'll-0',
        tailId: `ll-${values.length - 1}`,
        pointers: { HEAD: 'll-0', A: 'll-0', B: 'll-1' },
        banner: `Inserting ${insertVal} between ${values[0]} and ${values[1]}`,
      },
    });
    const nextVals = [values[0], insertVal, ...values.slice(1)];
    steps.push({
      stepIndex: 1,
      title: 'Rewire prev & next in Both Directions',
      explanation: `new->prev = A, new->next = B, A->next = new, B->prev = new. Bidirectional links complete!`,
      codeLine: 16,
      variables: { updatedLinks: 4, newNode: insertVal },
      state: {
        kind: 'linked-list',
        variant: 'doubly',
        nodes: buildNodes(nextVals, 'doubly', { 1: 'new' }),
        headId: 'll-0',
        tailId: `ll-${nextVals.length - 1}`,
        activeNodeId: 'll-1',
        pointers: { HEAD: 'll-0', TAIL: `ll-${nextVals.length - 1}` },
        banner: `Inserted ${insertVal} with prev & next pointers`,
      },
    });
    return steps;
  }

  const order = direction === 'forward' ? values.map((_, i) => i) : values.map((_, i) => values.length - 1 - i);
  const visited: number[] = [];
  order.forEach((idx) => {
    visited.push(values[idx]);
    steps.push({
      stepIndex: steps.length,
      title: `${direction === 'forward' ? 'Forward' : 'Backward'} Visit: ${values[idx]}`,
      explanation:
        direction === 'forward'
          ? `Following curr = curr->next from HEAD. Visited: ${visited.join(' -> ')}.`
          : `Following curr = curr->prev from TAIL. Visited: ${visited.join(' <- ')}.`,
      codeLine: 25,
      variables: { curr: values[idx], direction },
      state: {
        kind: 'linked-list',
        variant: 'doubly',
        nodes: buildNodes(values, 'doubly', { [idx]: 'active' }),
        headId: 'll-0',
        tailId: `ll-${values.length - 1}`,
        activeNodeId: `ll-${idx}`,
        pointers: { HEAD: 'll-0', TAIL: `ll-${values.length - 1}`, curr: `ll-${idx}` },
        banner: `${direction === 'forward' ? 'Forward' : 'Backward'}: ${visited.join(' → ')}`,
      },
    });
  });
  return steps;
}
