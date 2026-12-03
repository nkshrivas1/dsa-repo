import {
  ElementHighlight,
  HanoiVizState,
  RecursionFrame,
  RecursionTreeNode,
  RecursionVizState,
  TreeNodeViz,
  TreeVizState,
  VisualizationStep,
} from '../../types/visualization';

export function generateRecursionSteps(mode: 'factorial' | 'fibonacci', n: number): VisualizationStep<RecursionVizState>[] {
  const safeN = mode === 'factorial' ? Math.max(1, Math.min(n, 6)) : Math.max(1, Math.min(n, 4));
  const steps: VisualizationStep<RecursionVizState>[] = [];
  const frames: RecursionFrame[] = [];
  const treeNodes: RecursionTreeNode[] = [];
  let nodeCounter = 0;

  if (mode === 'factorial') {
    function fact(k: number, parentId: string | null, depth: number): number {
      const id = `r-${nodeCounter++}`;
      const label = `fact(${k})`;
      frames.push({ id, label, depth, active: true });
      treeNodes.push({ id, label, parentId, x: 0, y: -depth * 1.4, highlight: 'active' });
      steps.push({
        stepIndex: steps.length,
        title: `Call ${label}`,
        explanation: k <= 1 ? `Base case reached at fact(${k})!` : `Recursive case: push fact(${k}) and call fact(${k - 1}).`,
        codeLine: k <= 1 ? 5 : 6,
        variables: { n: k, stackDepth: frames.length },
        state: {
          kind: 'recursion',
          frames: frames.map((f, idx) => ({ ...f, active: idx === frames.length - 1 })),
          treeNodes: treeNodes.map((tn) => ({ ...tn, highlight: tn.id === id ? 'active' : 'default' })),
          activeNodeId: id,
          banner: `Pushed ${label} onto Call Stack`,
        },
      });
      const res = k <= 1 ? 1 : k * fact(k - 1, id, depth + 1);
      const tNode = treeNodes.find((t) => t.id === id);
      if (tNode) {
        tNode.result = res;
        tNode.highlight = 'found';
      }
      frames.pop();
      steps.push({
        stepIndex: steps.length,
        title: `Return ${label} = ${res}`,
        explanation: `${label} resolves to ${res} and pops off the Call Stack.`,
        codeLine: k <= 1 ? 5 : 7,
        variables: { n: k, returned: res, stackDepth: frames.length },
        state: {
          kind: 'recursion',
          frames: frames.map((f, idx) => ({ ...f, active: idx === frames.length - 1 })),
          treeNodes: treeNodes.map((tn) => ({ ...tn })),
          activeNodeId: id,
          banner: `${label} returned ${res}`,
        },
      });
      return res;
    }
    fact(safeN, null, 0);
  } else {
    function fib(k: number, parentId: string | null, depth: number, xPos: number, spread: number): number {
      const id = `r-${nodeCounter++}`;
      const label = `fib(${k})`;
      frames.push({ id, label, depth, active: true });
      treeNodes.push({ id, label, parentId, x: xPos, y: -depth * 1.4, highlight: 'active' });
      steps.push({
        stepIndex: steps.length,
        title: `Call ${label}`,
        explanation: k <= 1 ? `Base case: ${label} = ${k}.` : `Branching recursive call: ${label} -> fib(${k - 1}) + fib(${k - 2}).`,
        codeLine: k <= 1 ? 5 : 6,
        variables: { k, stackDepth: frames.length },
        state: {
          kind: 'recursion',
          frames: frames.map((f, idx) => ({ ...f, active: idx === frames.length - 1 })),
          treeNodes: treeNodes.map((tn) => ({ ...tn, highlight: tn.id === id ? 'active' : tn.result !== undefined ? 'sorted' : 'default' })),
          activeNodeId: id,
          banner: `Executing ${label}`,
        },
      });
      const res = k <= 1 ? k : fib(k - 1, id, depth + 1, xPos - spread, spread * 0.55) + fib(k - 2, id, depth + 1, xPos + spread, spread * 0.55);
      const tNode = treeNodes.find((t) => t.id === id);
      if (tNode) {
        tNode.result = res;
        tNode.highlight = 'found';
      }
      frames.pop();
      steps.push({
        stepIndex: steps.length,
        title: `Return ${label} = ${res}`,
        explanation: `${label} computed ${res} and unwound from stack.`,
        codeLine: 7,
        variables: { k, returned: res, stackDepth: frames.length },
        state: {
          kind: 'recursion',
          frames: frames.map((f, idx) => ({ ...f, active: idx === frames.length - 1 })),
          treeNodes: treeNodes.map((tn) => ({ ...tn })),
          activeNodeId: id,
          banner: `${label} -> ${res}`,
        },
      });
      return res;
    }
    fib(safeN, null, 0, 0, 3.2);
  }
  return steps;
}

export function generateHanoiSteps(numDisks: number): VisualizationStep<HanoiVizState>[] {
  const n = Math.max(2, Math.min(numDisks, 5));
  const pegs: [number[], number[], number[]] = [Array.from({ length: n }, (_, i) => n - i), [], []];
  const pegNames = ['A', 'B', 'C'];
  let moveCount = 0;

  const steps: VisualizationStep<HanoiVizState>[] = [
    {
      stepIndex: 0,
      title: `Towers of Hanoi (${n} Disks)`,
      explanation: `Move all ${n} disks from Peg A to Peg C using Peg B. Minimum moves = 2^${n} - 1 = ${Math.pow(2, n) - 1}.`,
      codeLine: 4,
      variables: { disks: n, totalMovesNeeded: Math.pow(2, n) - 1, moveCount: 0 },
      state: {
        kind: 'hanoi',
        numDisks: n,
        pegs: [[...pegs[0]], [...pegs[1]], [...pegs[2]]],
        moveCount: 0,
        banner: `Initial State: ${n} disks on Peg A`,
      },
    },
  ];

  function solve(k: number, src: number, aux: number, dst: number) {
    if (k === 1) {
      const disk = pegs[src].pop()!;
      pegs[dst].push(disk);
      moveCount++;
      steps.push({
        stepIndex: steps.length,
        title: `Move Disk ${disk}: ${pegNames[src]} -> ${pegNames[dst]}`,
        explanation: `Base case: move disk ${disk} directly from ${pegNames[src]} to ${pegNames[dst]}.`,
        codeLine: 6,
        variables: { disk, from: pegNames[src], to: pegNames[dst], moveCount },
        state: {
          kind: 'hanoi',
          numDisks: n,
          pegs: [[...pegs[0]], [...pegs[1]], [...pegs[2]]],
          movingDisk: disk,
          fromPeg: src,
          toPeg: dst,
          moveCount,
          banner: `Move #${moveCount}: Disk ${disk} (${pegNames[src]} → ${pegNames[dst]})`,
        },
      });
      return;
    }
    solve(k - 1, src, dst, aux);
    const disk = pegs[src].pop()!;
    pegs[dst].push(disk);
    moveCount++;
    steps.push({
      stepIndex: steps.length,
      title: `Move Disk ${disk}: ${pegNames[src]} -> ${pegNames[dst]}`,
      explanation: `Moved disk ${disk} from ${pegNames[src]} to ${pegNames[dst]} after clearing top ${k - 1} disks.`,
      codeLine: 10,
      variables: { disk, from: pegNames[src], to: pegNames[dst], moveCount },
      state: {
        kind: 'hanoi',
        numDisks: n,
        pegs: [[...pegs[0]], [...pegs[1]], [...pegs[2]]],
        movingDisk: disk,
        fromPeg: src,
        toPeg: dst,
        moveCount,
        banner: `Move #${moveCount}: Disk ${disk} (${pegNames[src]} → ${pegNames[dst]})`,
      },
    });
    solve(k - 1, aux, src, dst);
  }

  solve(n, 0, 1, 2);
  return steps;
}

interface RawTreeNode {
  id: string;
  value: number;
  left: RawTreeNode | null;
  right: RawTreeNode | null;
}

function buildBST(values: number[]): RawTreeNode | null {
  let root: RawTreeNode | null = null;
  let counter = 0;
  function insert(node: RawTreeNode | null, val: number): RawTreeNode {
    if (!node) return { id: `tn-${counter++}`, value: val, left: null, right: null };
    if (val < node.value) node.left = insert(node.left, val);
    else if (val > node.value) node.right = insert(node.right, val);
    return node;
  }
  values.forEach((v) => {
    root = insert(root, v);
  });
  return root;
}

function cloneRaw(n: RawTreeNode | null): RawTreeNode | null {
  if (!n) return null;
  return { id: n.id, value: n.value, left: cloneRaw(n.left), right: cloneRaw(n.right) };
}

function layoutTree(
  root: RawTreeNode | null,
  highlights: Record<string, ElementHighlight> = {},
  extended = false
): TreeNodeViz[] {
  const out: TreeNodeViz[] = [];
  let extCounter = 0;
  function walk(node: RawTreeNode | null, x: number, y: number, spread: number, arrIdx: number): string | null {
    if (!node) {
      if (extended) {
        const extId = `ext-${extCounter++}`;
        out.push({
          id: extId,
          value: '□',
          leftId: null,
          rightId: null,
          isExternal: true,
          arrayIndex: arrIdx,
          x,
          y,
          highlight: 'eliminated',
        });
        return extId;
      }
      return null;
    }
    const leftId = walk(node.left, x - spread, y - 1.5, spread * 0.54, 2 * arrIdx + 1);
    const rightId = walk(node.right, x + spread, y - 1.5, spread * 0.54, 2 * arrIdx + 2);
    out.push({
      id: node.id,
      value: node.value,
      leftId,
      rightId,
      isExternal: false,
      arrayIndex: arrIdx,
      x,
      y,
      highlight: highlights[node.id] ?? 'default',
    });
    return node.id;
  }
  walk(root, 0, 2.2, 2.8, 0);
  return out;
}

export function generateTreeStaticSteps(preset: 'types' | 'representation', variant: 'binary' | 'complete' | 'extended'): VisualizationStep<TreeVizState>[] {
  const vals = variant === 'complete' ? [50, 30, 70, 20, 40, 60] : [40, 20, 60, 10, 30, 50, 70];
  const root = buildBST(vals);
  const nodes = layoutTree(root, {}, variant === 'extended');
  return [
    {
      stepIndex: 0,
      title:
        preset === 'representation'
          ? 'Sequential Array vs Linked Tree Representation'
          : variant === 'extended'
          ? 'Extended Binary Tree (2-Tree)'
          : variant === 'complete'
          ? 'Complete Binary Tree'
          : 'Binary Tree Structure',
      explanation:
        preset === 'representation'
          ? 'Each node at index i has left child 2i+1 and right child 2i+2 in Sequential Array storage, or direct left/right pointers in Linked storage.'
          : variant === 'extended'
          ? 'Every null child pointer is replaced by an External dummy square node (□), making E = I + 1.'
          : 'A Complete Binary Tree fills every level from left to right without gaps.',
      codeLine: 7,
      variables: { internalNodes: vals.length, representation: preset === 'representation' ? 'Array + Linked' : variant },
      state: {
        kind: 'tree',
        mode: preset === 'representation' ? 'array-rep' : variant,
        nodes,
        rootId: root?.id ?? null,
        visitOrder: [],
        showArrayView: preset === 'representation',
        banner: preset === 'representation' ? 'Array Indices: Left = 2i+1, Right = 2i+2' : `Mode: ${variant} tree`,
      },
    },
  ];
}

export function generateTreeTraversalSteps(
  values: number[],
  orderType: 'inorder' | 'preorder' | 'postorder'
): VisualizationStep<TreeVizState>[] {
  const root = buildBST(values);
  const visited: number[] = [];
  const visitedIds = new Set<string>();
  const steps: VisualizationStep<TreeVizState>[] = [
    {
      stepIndex: 0,
      title: `Start ${orderType.toUpperCase()} Traversal`,
      explanation:
        orderType === 'inorder'
          ? 'In-order follows Left -> Node -> Right.'
          : orderType === 'preorder'
          ? 'Pre-order follows Node -> Left -> Right.'
          : 'Post-order follows Left -> Right -> Node.',
      codeLine: orderType === 'inorder' ? 6 : orderType === 'preorder' ? 12 : 18,
      variables: { traversal: orderType, visitedCount: 0 },
      state: {
        kind: 'tree',
        mode: 'traversal',
        nodes: layoutTree(root),
        rootId: root?.id ?? null,
        visitOrder: [],
        banner: `Starting ${orderType} traversal`,
      },
    },
  ];

  function visit(node: RawTreeNode) {
    visited.push(node.value);
    visitedIds.add(node.id);
    const hl: Record<string, ElementHighlight> = {};
    visitedIds.forEach((id) => (hl[id] = 'sorted'));
    hl[node.id] = 'found';
    steps.push({
      stepIndex: steps.length,
      title: `Visit Node ${node.value}`,
      explanation: `Visited ${node.value}. Order so far: [${visited.join(' → ')}].`,
      codeLine: orderType === 'inorder' ? 9 : orderType === 'preorder' ? 14 : 21,
      variables: { currentNode: node.value, visitedOrder: visited.join(' ') },
      state: {
        kind: 'tree',
        mode: 'traversal',
        nodes: layoutTree(root, hl),
        rootId: root?.id ?? null,
        visitOrder: [...visited],
        activeNodeId: node.id,
        banner: `${orderType.toUpperCase()}: ${visited.join(' → ')}`,
      },
    });
  }

  function walk(node: RawTreeNode | null) {
    if (!node) return;
    if (orderType === 'preorder') visit(node);
    walk(node.left);
    if (orderType === 'inorder') visit(node);
    walk(node.right);
    if (orderType === 'postorder') visit(node);
  }
  walk(root);

  return steps;
}

export function generateBSTOperationSteps(
  baseValues: number[],
  op: 'search' | 'insert' | 'delete',
  key: number
): VisualizationStep<TreeVizState>[] {
  const root = buildBST(baseValues);
  const steps: VisualizationStep<TreeVizState>[] = [
    {
      stepIndex: 0,
      title: `BST ${op.toUpperCase()}(${key})`,
      explanation: `Start at root (${root?.value}) comparing against key = ${key}.`,
      codeLine: 6,
      variables: { key, operation: op },
      state: {
        kind: 'tree',
        mode: 'bst',
        nodes: layoutTree(root),
        rootId: root?.id ?? null,
        visitOrder: [],
        banner: `BST ${op}(${key})`,
      },
    },
  ];

  let curr = root;
  const path: string[] = [];
  let foundNode: RawTreeNode | null = null;

  while (curr) {
    path.push(curr.id);
    const hl: Record<string, ElementHighlight> = {};
    path.forEach((id) => (hl[id] = 'compare'));
    if (curr.value === key) {
      hl[curr.id] = op === 'delete' ? 'deleted' : 'found';
      foundNode = curr;
      steps.push({
        stepIndex: steps.length,
        title: `Reached ${curr.value} == ${key}`,
        explanation:
          op === 'search'
            ? `Found ${key} in ${path.length} step(s)!`
            : op === 'insert'
            ? `${key} already exists in BST.`
            : `Located target ${key} for deletion.`,
        codeLine: 8,
        variables: { curr: curr.value, key, stepsTaken: path.length },
        state: {
          kind: 'tree',
          mode: 'bst',
          nodes: layoutTree(root, hl),
          rootId: root?.id ?? null,
          visitOrder: [curr.value],
          activeNodeId: curr.id,
          banner: `Found ${key}!`,
        },
      });
      break;
    }
    const goLeft = key < curr.value;
    hl[curr.id] = 'active';
    steps.push({
      stepIndex: steps.length,
      title: `${key} ${goLeft ? '<' : '>'} ${curr.value} -> Go ${goLeft ? 'Left' : 'Right'}`,
      explanation: `Since ${key} is ${goLeft ? 'smaller' : 'larger'} than ${curr.value}, follow ${goLeft ? 'left' : 'right'} child.`,
      codeLine: goLeft ? 9 : 10,
      variables: { curr: curr.value, key, direction: goLeft ? 'LEFT' : 'RIGHT' },
      state: {
        kind: 'tree',
        mode: 'bst',
        nodes: layoutTree(root, hl),
        rootId: root?.id ?? null,
        visitOrder: [],
        activeNodeId: curr.id,
        banner: `${key} ${goLeft ? '<' : '>'} ${curr.value} → ${goLeft ? 'Left' : 'Right'}`,
      },
    });
    curr = goLeft ? curr.left : curr.right;
  }

  if (op === 'search' && !foundNode) {
    steps.push({
      stepIndex: steps.length,
      title: `${key} Not Found (nullptr)`,
      explanation: `Reached nullptr leaf link without finding ${key}. Return false.`,
      codeLine: 12,
      variables: { key, found: 'false' },
      state: {
        kind: 'tree',
        mode: 'bst',
        nodes: layoutTree(root),
        rootId: root?.id ?? null,
        visitOrder: [],
        banner: `${key} not in BST`,
      },
    });
  } else if (op === 'insert' && !foundNode) {
    const newTree = buildBST([...baseValues, key]);
    const nodes = layoutTree(newTree);
    const insertedNode = nodes.find((n) => n.value === key);
    if (insertedNode) insertedNode.highlight = 'new';
    steps.push({
      stepIndex: steps.length,
      title: `Inserted ${key} as New Leaf`,
      explanation: `Reached nullptr link and attached new node ${key} while preserving BST invariant!`,
      codeLine: 6,
      variables: { inserted: key },
      state: {
        kind: 'tree',
        mode: 'bst',
        nodes,
        rootId: newTree?.id ?? null,
        visitOrder: [key],
        activeNodeId: insertedNode?.id,
        banner: `Inserted ${key} as leaf`,
      },
    });
  } else if (op === 'delete' && foundNode) {
    const treeCopy = cloneRaw(root);
    let caseLabel = 'Case 1: Leaf Node';
    if (foundNode.left && foundNode.right) caseLabel = 'Case 3: Two Children (In-order Successor)';
    else if (foundNode.left || foundNode.right) caseLabel = 'Case 2: One Child';

    function deleteNode(node: RawTreeNode | null, target: number): RawTreeNode | null {
      if (!node) return null;
      if (target < node.value) node.left = deleteNode(node.left, target);
      else if (target > node.value) node.right = deleteNode(node.right, target);
      else {
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        let succ = node.right;
        while (succ.left) succ = succ.left;
        node.value = succ.value;
        node.right = deleteNode(node.right, succ.value);
      }
      return node;
    }

    const updated = deleteNode(treeCopy, key);
    steps.push({
      stepIndex: steps.length,
      title: `Deleted ${key} (${caseLabel})`,
      explanation:
        caseLabel.startsWith('Case 3')
          ? `Replaced ${key} with its In-order Successor (smallest node in right subtree), then removed the duplicate successor.`
          : caseLabel.startsWith('Case 2')
          ? `Bypassed ${key} by promoting its single child subtree.`
          : `Removed leaf ${key} cleanly.`,
      codeLine: caseLabel.startsWith('Case 3') ? 11 : 9,
      variables: { deleted: key, case: caseLabel },
      state: {
        kind: 'tree',
        mode: 'bst',
        nodes: layoutTree(updated),
        rootId: updated?.id ?? null,
        visitOrder: [],
        banner: `${caseLabel} complete`,
      },
    });
  }

  return steps;
}
