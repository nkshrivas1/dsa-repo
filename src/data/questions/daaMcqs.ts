import { DaaMcqQuestion, DaaTopicMeta, DaaUnitMeta } from '../../types/assessment';
import { DAA_UNITS_1_TO_3 } from './daaUnits1to3';
import { DAA_UNITS_4_TO_6 } from './daaUnits4to6';
import { DAA_NUMERICAL_QUESTIONS } from './daaNumerical';

export const DAA_COURSE_TITLE = 'CSE 408 • Design and Analysis of Algorithms';
export { DAA_NUMERICAL_QUESTIONS };

export const DAA_UNITS: DaaUnitMeta[] = [
  {
    id: 'daa-unit-1',
    number: 1,
    roman: 'I',
    title: 'Analysis of Algorithms, Complexity Measures & Divide-and-Conquer',
    subtitle: 'Asymptotics, Recurrences, Strassen’s Matrix Multiplication & Order Statistics',
    topics: [
      {
        code: '1.1',
        title: 'Time & Space Complexity and Asymptotic Notations',
        unitId: 'daa-unit-1',
        relatedTopicId: 'asymptotic-notations',
      },
      {
        code: '1.2',
        title: 'Complexity Analysis of Insertion Sort and Merge Sort',
        unitId: 'daa-unit-1',
        relatedTopicId: 'merge-sort',
      },
      {
        code: '1.3',
        title: 'Analysis of Iterative Algorithms',
        unitId: 'daa-unit-1',
        relatedTopicId: 'complexity-analysis',
      },
      {
        code: '1.4',
        title: 'Analysis of Recursive Algorithms (Substitution, Recursion Tree & Master Method)',
        unitId: 'daa-unit-1',
        relatedTopicId: 'recursion-intro',
      },
      {
        code: '1.5',
        title: "Divide-and-Conquer & Strassen's Matrix Multiplication",
        unitId: 'daa-unit-1',
      },
      {
        code: '1.6',
        title: 'Order Statistics (Quickselect, k-th Smallest & k-th Largest)',
        unitId: 'daa-unit-1',
        relatedTopicId: 'quick-sort',
      },
    ],
  },
  {
    id: 'daa-unit-2',
    number: 2,
    roman: 'II',
    title: 'String Matching Algorithms & Computational Geometry',
    subtitle: 'Naive Matching, Rabin-Karp, KMP, Trie, Closest-Pair & Convex Hull',
    topics: [
      {
        code: '2.1',
        title: 'Sequential Search & Brute-Force / Naive Pattern Matching',
        unitId: 'daa-unit-2',
        relatedTopicId: 'linear-search',
      },
      {
        code: '2.2',
        title: 'Rabin-Karp Algorithm',
        unitId: 'daa-unit-2',
      },
      {
        code: '2.3',
        title: 'Knuth-Morris-Pratt (KMP) Algorithm',
        unitId: 'daa-unit-2',
      },
      {
        code: '2.4',
        title: 'Data Structures for String Processing — Trie (Prefix Tree)',
        unitId: 'daa-unit-2',
      },
      {
        code: '2.5',
        title: 'Computational Geometry — Closest-Pair Problem',
        unitId: 'daa-unit-2',
      },
      {
        code: '2.6',
        title: 'Computational Geometry — Convex Hull',
        unitId: 'daa-unit-2',
      },
    ],
  },
  {
    id: 'daa-unit-3',
    number: 3,
    roman: 'III',
    title: 'Dynamic Programming',
    subtitle: 'Optimal Substructure, Binomial Coefficients, Memory Functions, Knapsack, MCM, LCS & OBST',
    topics: [
      {
        code: '3.1',
        title: 'Introduction to Dynamic Programming (Optimal Substructure & Overlapping Subproblems)',
        unitId: 'daa-unit-3',
      },
      {
        code: '3.2',
        title: 'Computing a Binomial Coefficient',
        unitId: 'daa-unit-3',
      },
      {
        code: '3.3',
        title: 'Memory Functions (Top-Down Memoization)',
        unitId: 'daa-unit-3',
      },
      {
        code: '3.4',
        title: '0/1 Knapsack Problem (Dynamic Programming)',
        unitId: 'daa-unit-3',
      },
      {
        code: '3.5',
        title: 'Matrix-Chain Multiplication & Longest Common Subsequence (LCS)',
        unitId: 'daa-unit-3',
      },
      {
        code: '3.6',
        title: 'Optimal Binary Search Trees (OBST)',
        unitId: 'daa-unit-3',
      },
    ],
  },
  {
    id: 'daa-unit-4',
    number: 4,
    roman: 'IV',
    title: 'Graph Algorithms, Network Optimization & Greedy Technique',
    subtitle: 'BFS/DFS, Topological Sort, Fractional Knapsack, MST, Dijkstra, Bellman-Ford & Floyd-Warshall',
    topics: [
      {
        code: '4.1',
        title: 'Graph Representations, BFS & DFS',
        unitId: 'daa-unit-4',
        relatedTopicId: 'graph-bfs',
      },
      {
        code: '4.2',
        title: 'Topological Sort',
        unitId: 'daa-unit-4',
        relatedTopicId: 'graph-dfs',
      },
      {
        code: '4.3',
        title: 'Greedy Approach & Fractional Knapsack',
        unitId: 'daa-unit-4',
      },
      {
        code: '4.4',
        title: "Minimum Spanning Trees — Prim's & Kruskal's Algorithms",
        unitId: 'daa-unit-4',
      },
      {
        code: '4.5',
        title: 'Single-Source Shortest Paths (Dijkstra & Bellman-Ford)',
        unitId: 'daa-unit-4',
        relatedTopicId: 'dijkstra-algorithm',
      },
      {
        code: '4.6',
        title: 'All-Pairs Shortest Paths (Floyd-Warshall Algorithm)',
        unitId: 'daa-unit-4',
        relatedTopicId: 'floyd-warshall-algorithm',
      },
    ],
  },
  {
    id: 'daa-unit-5',
    number: 5,
    roman: 'V',
    title: 'Transform-and-Conquer & Advanced Algorithmic Techniques',
    subtitle: 'AVL & Red-Black Trees, Counting Sort, Radix Sort, Bucket Sort, Monotonic Stack/Queue & Two Pointers',
    topics: [
      {
        code: '5.1',
        title: 'Transform-and-Conquer & Balanced Search Trees (AVL & Red-Black Trees)',
        unitId: 'daa-unit-5',
        relatedTopicId: 'bst-intro-search',
      },
      {
        code: '5.2',
        title: 'Counting Sort',
        unitId: 'daa-unit-5',
      },
      {
        code: '5.3',
        title: 'Radix Sort',
        unitId: 'daa-unit-5',
      },
      {
        code: '5.4',
        title: 'Bucket Sort',
        unitId: 'daa-unit-5',
      },
      {
        code: '5.5',
        title: 'Monotonic Stack & Monotonic Queue',
        unitId: 'daa-unit-5',
        relatedTopicId: 'deques',
      },
      {
        code: '5.6',
        title: 'Two-Pointers Technique',
        unitId: 'daa-unit-5',
      },
    ],
  },
  {
    id: 'daa-unit-6',
    number: 6,
    roman: 'VI',
    title: 'Backtracking, Branch & Bound, Approximation & Complexity Classes',
    subtitle: 'n-Queens, Subset-Sum, TSP, Vertex Cover, Set Cover, Bin Packing, P vs NP & NP-Completeness',
    topics: [
      {
        code: '6.1',
        title: 'Backtracking (n-Queens, Hamiltonian Circuit & Subset-Sum)',
        unitId: 'daa-unit-6',
        relatedTopicId: 'recursion-intro',
      },
      {
        code: '6.2',
        title: 'Branch and Bound (Assignment Problem)',
        unitId: 'daa-unit-6',
      },
      {
        code: '6.3',
        title: 'Branch and Bound (0/1 Knapsack & Traveling Salesman Problem)',
        unitId: 'daa-unit-6',
      },
      {
        code: '6.4',
        title: 'Approximation Algorithms (Vertex-Cover, Set-Covering & Bin Packing)',
        unitId: 'daa-unit-6',
      },
      {
        code: '6.5',
        title: 'Complexity Classes — P, NP, NP-Hard & NP-Complete',
        unitId: 'daa-unit-6',
      },
      {
        code: '6.6',
        title: 'Integrated Complexity & Algorithm Selection Synthesis',
        unitId: 'daa-unit-6',
      },
    ],
  },
];

export const DAA_TOPICS: DaaTopicMeta[] = DAA_UNITS.flatMap((u) => u.topics);

export const DAA_MCQS: DaaMcqQuestion[] = [
  ...DAA_UNITS_1_TO_3,
  ...DAA_UNITS_4_TO_6,
  ...DAA_NUMERICAL_QUESTIONS,
];
