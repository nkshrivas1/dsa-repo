export interface VisualizationStep<TState = unknown> {
  stepIndex: number;
  title: string;
  explanation: string;
  codeLine: number;
  variables: Record<string, string | number>;
  state: TState;
}

export type ElementHighlight =
  | 'default'
  | 'active'
  | 'compare'
  | 'swap'
  | 'sorted'
  | 'found'
  | 'pivot'
  | 'eliminated'
  | 'new'
  | 'deleted'
  | 'warning';

export interface ArrayItem {
  id: string;
  value: number | string;
  index: number;
  address?: string;
  highlight: ElementHighlight;
  pointerLabel?: string;
}

export interface ArrayVizState {
  kind: 'array';
  items: ArrayItem[];
  secondaryItems?: ArrayItem[];
  mergedItems?: ArrayItem[];
  showMemoryAddresses?: boolean;
  pointers?: Record<string, number>;
  banner?: string;
}

export interface SortingVizState {
  kind: 'sorting';
  values: number[];
  highlights: Record<number, ElementHighlight>;
  pointers?: Record<string, number>;
  comparisons: number;
  swaps: number;
  subarrayRange?: [number, number];
  auxArray?: number[];
  banner?: string;
}

export interface SearchingVizState {
  kind: 'searching';
  values: number[];
  target: number;
  highlights: Record<number, ElementHighlight>;
  pointers: Record<string, number>;
  comparisons: number;
  mode: 'linear' | 'binary' | 'compare';
  linearIndex?: number;
  linearComparisons?: number;
  binaryComparisons?: number;
  banner?: string;
}

export interface LinkedListNodeViz {
  id: string;
  value: number | string;
  address: string;
  nextAddress: string | null;
  prevAddress?: string | null;
  highlight: ElementHighlight;
  isHeader?: boolean;
  roleLabel?: string;
}

export interface LinkedListVizState {
  kind: 'linked-list';
  variant: 'singly' | 'circular' | 'header-grounded' | 'header-circular' | 'doubly';
  nodes: LinkedListNodeViz[];
  headId: string | null;
  tailId?: string | null;
  activeNodeId?: string | null;
  pointers: Record<string, string | null>;
  banner?: string;
}

export interface StackVizState {
  kind: 'stack';
  representation: 'array' | 'linked-list';
  items: { id: string; value: string | number; address?: string; highlight: ElementHighlight }[];
  capacity: number;
  topIndex: number;
  overflow?: boolean;
  underflow?: boolean;
  banner?: string;
}

export interface ExpressionVizState {
  kind: 'expression';
  mode: 'infix-to-postfix' | 'infix-to-prefix' | 'postfix-eval' | 'prefix-eval';
  tokens: string[];
  currentTokenIndex: number;
  stack: string[];
  output: string[];
  result?: string | number;
  banner?: string;
}

export interface QueueVizState {
  kind: 'queue';
  variant: 'linear-array' | 'circular-array' | 'linked-list' | 'priority' | 'deque';
  items: {
    id: string;
    value: string | number;
    priority?: number;
    address?: string;
    highlight: ElementHighlight;
  }[];
  capacity: number;
  front: number;
  rear: number;
  banner?: string;
}

export interface RecursionFrame {
  id: string;
  label: string;
  depth: number;
  returnValue?: string | number;
  active: boolean;
}

export interface RecursionTreeNode {
  id: string;
  label: string;
  parentId: string | null;
  x: number;
  y: number;
  highlight: ElementHighlight;
  result?: string | number;
}

export interface RecursionVizState {
  kind: 'recursion';
  frames: RecursionFrame[];
  treeNodes: RecursionTreeNode[];
  activeNodeId?: string;
  banner?: string;
}

export interface HanoiVizState {
  kind: 'hanoi';
  numDisks: number;
  pegs: [number[], number[], number[]]; // disk sizes (larger = wider)
  movingDisk?: number;
  fromPeg?: number;
  toPeg?: number;
  moveCount: number;
  banner?: string;
}

export interface TreeNodeViz {
  id: string;
  value: number | string;
  leftId: string | null;
  rightId: string | null;
  isExternal?: boolean; // for extended binary trees
  arrayIndex?: number;
  x: number;
  y: number;
  highlight: ElementHighlight;
}

export interface TreeVizState {
  kind: 'tree';
  mode: 'binary' | 'complete' | 'extended' | 'array-rep' | 'linked-rep' | 'traversal' | 'bst';
  nodes: TreeNodeViz[];
  rootId: string | null;
  visitOrder: (string | number)[];
  activeNodeId?: string | null;
  showArrayView?: boolean;
  banner?: string;
}

export interface HeapVizState {
  kind: 'heap';
  heapType: 'max' | 'min';
  values: number[];
  sortedSuffixCount: number;
  highlights: Record<number, ElementHighlight>;
  swapPair?: [number, number];
  banner?: string;
}

export interface HashBucket {
  index: number;
  chain: { key: number; highlight: ElementHighlight }[];
  occupied: boolean;
  deleted?: boolean;
  highlight: ElementHighlight;
}

export interface HashTableVizState {
  kind: 'hashing';
  strategy: 'chaining' | 'linear' | 'quadratic' | 'double';
  tableSize: number;
  buckets: HashBucket[];
  currentKey?: number;
  hashCalculation?: string;
  probeSequence: number[];
  collisions: number;
  banner?: string;
}

export interface GraphVertexViz {
  id: string;
  label: string;
  x: number;
  y: number;
  z: number;
  highlight: ElementHighlight;
  distance?: number | string;
}

export interface GraphEdgeViz {
  id: string;
  from: string;
  to: string;
  weight: number;
  directed: boolean;
  highlight: ElementHighlight;
}

export interface GraphVizState {
  kind: 'graph';
  algorithm: 'builder' | 'bfs' | 'dfs' | 'dijkstra' | 'bellman-ford' | 'floyd-warshall';
  vertices: GraphVertexViz[];
  edges: GraphEdgeViz[];
  directed: boolean;
  weighted: boolean;
  frontier?: string[]; // Queue for BFS, Stack for DFS
  visited: string[];
  matrix?: (number | string)[][];
  matrixLabels?: string[];
  activeMatrixCell?: [number, number];
  banner?: string;
}

export interface ComplexityVizState {
  kind: 'complexity';
  mode: 'notations' | 'tradeoff' | 'data-structures' | 'growth';
  nValue: number;
  activeCurves: string[];
  highlightedConcept?: string;
  banner?: string;
}

export interface OopMemberViz {
  name: string;
  visibility?: 'public' | 'private' | 'protected';
  isVirtual?: boolean;
  isStatic?: boolean;
  value?: string;
}

export interface OopBoxViz {
  id: string;
  label: string;
  kind: 'class' | 'object' | 'smart-ptr' | 'vtable' | 'template' | string;
  subtitle?: string;
  x: number;
  y: number;
  z?: number;
  highlight: ElementHighlight;
  address?: string;
  members?: OopMemberViz[];
}

export interface OopLinkViz {
  id: string;
  from: string;
  to: string;
  kind: 'owns' | 'vptr' | 'calls' | 'inherits' | 'friend' | string;
  label?: string;
  highlight?: ElementHighlight;
}

export interface OopVizState {
  kind: 'oop';
  boxes: OopBoxViz[];
  links: OopLinkViz[];
  banner?: string;
}

export interface DpCellViz {
  row: number;
  col: number;
  value: string | number;
  highlight: ElementHighlight;
}

export interface DpVizState {
  kind: 'dp';
  variant?: 'table-1d' | 'table-2d';
  rows: number;
  cols: number;
  rowLabels?: string[];
  colLabels?: string[];
  cells: DpCellViz[];
  dependencyCells?: [number, number][];
  banner?: string;
}

export type AnyVizState =
  | ArrayVizState
  | SortingVizState
  | SearchingVizState
  | LinkedListVizState
  | StackVizState
  | ExpressionVizState
  | QueueVizState
  | RecursionVizState
  | HanoiVizState
  | TreeVizState
  | HeapVizState
  | HashTableVizState
  | GraphVizState
  | ComplexityVizState
  | OopVizState
  | DpVizState;
