import { TopicDefinition } from '../types/syllabus';
import { AnyVizState, VisualizationStep } from '../types/visualization';
import {
  generateArrayDeletionSteps,
  generateArrayInsertionSteps,
  generateArrayMemorySteps,
  generateArrayMergeSteps,
  generateArrayTraversalSteps,
} from './algorithms/arrayEngine';
import { generateComplexitySteps } from './algorithms/complexityEngine';
import {
  CustomGraphInput,
  DEFAULT_GRAPH,
  NEGATIVE_WEIGHT_GRAPH,
  generateBFSSteps,
  generateBellmanFordSteps,
  generateDFSSteps,
  generateDijkstraSteps,
  generateFloydWarshallSteps,
  generateGraphBuilderSteps,
} from './algorithms/graphEngine';
import { generateHashingSteps, generateHeapSteps } from './algorithms/heapHashEngine';
import {
  generateDoublyLinkedListSteps,
  generateHeaderLinkedListSteps,
  generateLinkedListDeleteSteps,
  generateLinkedListInsertSteps,
  generateLinkedListMemorySteps,
  generateLinkedListTraversalSteps,
} from './algorithms/linkedListEngine';
import { generateBinarySearchSteps, generateLinearSearchSteps } from './algorithms/searchingEngine';
import {
  generateBubbleSortSteps,
  generateInsertionSortSteps,
  generateMergeSortSteps,
  generateQuickSortSteps,
  generateSelectionSortSteps,
} from './algorithms/sortingEngine';
import {
  generateExpressionConversionSteps,
  generatePostfixEvalSteps,
  generateQueueDemoSteps,
  generateStackDemoSteps,
} from './algorithms/stackQueueEngine';
import {
  generateBSTOperationSteps,
  generateHanoiSteps,
  generateRecursionSteps,
  generateTreeStaticSteps,
  generateTreeTraversalSteps,
} from './algorithms/treeRecursionEngine';
import { generateOopSteps } from './algorithms/oopEngine';

export interface VizInputs {
  arrayValues: number[];
  secondArrayValues: number[];
  insertPos: number;
  insertVal: number;
  searchTarget: number;
  compareLinear: boolean;
  expressionInput: string;
  postfixInput: string;
  evalMode: 'postfix-eval' | 'prefix-eval';
  expressionMode: 'infix-to-postfix' | 'infix-to-prefix';
  stackRep: 'array' | 'linked-list';
  stackOps: { type: 'push' | 'pop'; value?: number }[];
  queueVariant: 'circular-array' | 'linked-list' | 'priority' | 'deque';
  queueOps: { type: 'enqueue' | 'dequeue' | 'pushFront' | 'popBack'; value?: number; priority?: number }[];
  recursionMode: 'factorial' | 'fibonacci';
  recursionN: number;
  hanoiDisks: number;
  treeVariant: 'binary' | 'complete' | 'extended';
  traversalOrder: 'inorder' | 'preorder' | 'postorder';
  bstValues: number[];
  bstKey: number;
  bstOp: 'search' | 'insert' | 'delete';
  heapType: 'max' | 'min';
  heapValues: number[];
  heapInsertVal: number;
  hashKeys: number[];
  hashStrategy: 'chaining' | 'linear' | 'quadratic' | 'double';
  hashTableSize: number;
  linkedListCircular: boolean;
  doublyMode: 'forward' | 'backward' | 'insert';
  graph: CustomGraphInput;
  graphStartId: string;
  complexityN: number;
}

export const DEFAULT_VIZ_INPUTS: VizInputs = {
  arrayValues: [38, 12, 45, 19, 7, 29],
  secondArrayValues: [9, 18, 35, 52],
  insertPos: 2,
  insertVal: 99,
  searchTarget: 29,
  compareLinear: true,
  expressionInput: '(A+B)*C-D',
  postfixInput: '5 3 2 * + 4 -',
  evalMode: 'postfix-eval',
  expressionMode: 'infix-to-postfix',
  stackRep: 'array',
  stackOps: [
    { type: 'push', value: 10 },
    { type: 'push', value: 25 },
    { type: 'push', value: 40 },
    { type: 'push', value: 55 },
    { type: 'push', value: 70 },
    { type: 'pop' },
  ],
  queueVariant: 'circular-array',
  queueOps: [
    { type: 'enqueue', value: 14, priority: 3 },
    { type: 'enqueue', value: 28, priority: 9 },
    { type: 'enqueue', value: 42, priority: 5 },
    { type: 'dequeue' },
    { type: 'enqueue', value: 64, priority: 7 },
  ],
  recursionMode: 'factorial',
  recursionN: 4,
  hanoiDisks: 3,
  treeVariant: 'extended',
  traversalOrder: 'inorder',
  bstValues: [50, 30, 70, 20, 40, 60, 80],
  bstKey: 50,
  bstOp: 'delete',
  heapType: 'max',
  heapValues: [42, 18, 73, 29, 55, 11, 64],
  heapInsertVal: 95,
  hashKeys: [12, 19, 26, 13, 33, 40],
  hashStrategy: 'linear',
  hashTableSize: 7,
  linkedListCircular: true,
  doublyMode: 'forward',
  graph: DEFAULT_GRAPH,
  graphStartId: 'A',
  complexityN: 16,
};

export function generateStepsForTopic(
  topic: TopicDefinition,
  inputs: VizInputs
): VisualizationStep<AnyVizState>[] {
  const { id, visualizerKind, visualizerPreset } = topic;

  switch (visualizerKind) {
    case 'complexity':
      return generateComplexitySteps(
        (visualizerPreset as 'notations' | 'tradeoff' | 'data-structures' | 'growth') || 'growth',
        inputs.complexityN
      );

    case 'array':
      if (visualizerPreset === 'memory') return generateArrayMemorySteps(inputs.arrayValues);
      if (visualizerPreset === 'traversal') return generateArrayTraversalSteps(inputs.arrayValues);
      if (visualizerPreset === 'insertion')
        return generateArrayInsertionSteps(inputs.arrayValues, inputs.insertPos, inputs.insertVal, 8);
      if (visualizerPreset === 'deletion') return generateArrayDeletionSteps(inputs.arrayValues, inputs.insertPos);
      if (visualizerPreset === 'merging')
        return generateArrayMergeSteps(inputs.arrayValues, inputs.secondArrayValues);
      return generateArrayTraversalSteps(inputs.arrayValues);

    case 'sorting':
      if (visualizerPreset === 'bubble') return generateBubbleSortSteps(inputs.arrayValues);
      if (visualizerPreset === 'insertion') return generateInsertionSortSteps(inputs.arrayValues);
      if (visualizerPreset === 'selection') return generateSelectionSortSteps(inputs.arrayValues);
      if (visualizerPreset === 'merge') return generateMergeSortSteps(inputs.arrayValues);
      if (visualizerPreset === 'quick') return generateQuickSortSteps(inputs.arrayValues);
      return generateBubbleSortSteps(inputs.arrayValues);

    case 'searching':
      if (visualizerPreset === 'linear') return generateLinearSearchSteps(inputs.arrayValues, inputs.searchTarget);
      return generateBinarySearchSteps(inputs.arrayValues, inputs.searchTarget, inputs.compareLinear);

    case 'linked-list':
      if (visualizerPreset === 'singly-memory') return generateLinkedListMemorySteps(inputs.arrayValues.slice(0, 5));
      if (visualizerPreset === 'singly-traversal')
        return generateLinkedListTraversalSteps(inputs.arrayValues.slice(0, 5));
      if (visualizerPreset === 'singly-insert')
        return generateLinkedListInsertSteps(inputs.arrayValues.slice(0, 4), inputs.insertPos, inputs.insertVal);
      if (visualizerPreset === 'singly-delete')
        return generateLinkedListDeleteSteps(inputs.arrayValues.slice(0, 5), inputs.insertPos);
      if (visualizerPreset === 'header-circular')
        return generateHeaderLinkedListSteps(inputs.arrayValues.slice(0, 4), inputs.linkedListCircular);
      if (visualizerPreset === 'doubly')
        return generateDoublyLinkedListSteps(inputs.arrayValues.slice(0, 4), inputs.doublyMode, inputs.insertVal);
      return generateLinkedListTraversalSteps(inputs.arrayValues.slice(0, 5));

    case 'stack':
      return generateStackDemoSteps(
        id === 'stack-intro-representation' ? inputs.stackRep : 'array',
        inputs.stackOps,
        4
      );

    case 'expression':
      if (visualizerPreset === 'postfix-eval') return generatePostfixEvalSteps(inputs.postfixInput, inputs.evalMode);
      return generateExpressionConversionSteps(inputs.expressionInput, inputs.expressionMode);

    case 'queue': {
      const variant =
        visualizerPreset === 'priority'
          ? 'priority'
          : visualizerPreset === 'deque'
          ? 'deque'
          : id === 'queue-intro-representation'
          ? inputs.queueVariant
          : 'circular-array';
      return generateQueueDemoSteps(variant, inputs.queueOps, 5);
    }

    case 'recursion':
      return generateRecursionSteps(inputs.recursionMode, inputs.recursionN);

    case 'hanoi':
      return generateHanoiSteps(inputs.hanoiDisks);

    case 'tree':
      if (visualizerPreset === 'types' || visualizerPreset === 'representation')
        return generateTreeStaticSteps(visualizerPreset, inputs.treeVariant);
      if (visualizerPreset === 'traversal')
        return generateTreeTraversalSteps(inputs.bstValues, inputs.traversalOrder);
      if (visualizerPreset === 'bst-search')
        return generateBSTOperationSteps(inputs.bstValues, 'search', inputs.bstKey);
      if (visualizerPreset === 'bst-insert')
        return generateBSTOperationSteps(inputs.bstValues, 'insert', inputs.bstKey);
      if (visualizerPreset === 'bst-delete')
        return generateBSTOperationSteps(inputs.bstValues, 'delete', inputs.bstKey);
      return generateTreeTraversalSteps(inputs.bstValues, inputs.traversalOrder);

    case 'heap':
      return generateHeapSteps(
        inputs.heapValues,
        inputs.heapType,
        (visualizerPreset as 'intro' | 'insert' | 'delete' | 'heapsort') || 'intro',
        inputs.heapInsertVal
      );

    case 'hashing': {
      const strat =
        id === 'open-hashing-chaining'
          ? 'chaining'
          : id === 'closed-hashing-linear-probing'
          ? 'linear'
          : id === 'quadratic-probing-double-hashing'
          ? inputs.hashStrategy === 'quadratic' || inputs.hashStrategy === 'double'
            ? inputs.hashStrategy
            : 'double'
          : inputs.hashStrategy;
      return generateHashingSteps(inputs.hashKeys, strat, inputs.hashTableSize);
    }

    case 'graph': {
      const g =
        visualizerPreset === 'bellman-ford' && inputs.graph === DEFAULT_GRAPH
          ? NEGATIVE_WEIGHT_GRAPH
          : inputs.graph;
      if (visualizerPreset === 'builder') return generateGraphBuilderSteps(g);
      if (visualizerPreset === 'bfs') return generateBFSSteps(g, inputs.graphStartId);
      if (visualizerPreset === 'dfs') return generateDFSSteps(g, inputs.graphStartId);
      if (visualizerPreset === 'dijkstra') return generateDijkstraSteps(g, inputs.graphStartId);
      if (visualizerPreset === 'bellman-ford') return generateBellmanFordSteps(g, inputs.graphStartId);
      if (visualizerPreset === 'floyd-warshall') return generateFloydWarshallSteps(g);
      return generateGraphBuilderSteps(g);
    }

    case 'oop':
    case 'dp':
      return generateOopSteps(id);

    default:
      return generateComplexitySteps('growth', inputs.complexityN);
  }
}
