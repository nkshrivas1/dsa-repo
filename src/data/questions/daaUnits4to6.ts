import { DaaMcqQuestion } from '../../types/assessment';

export const DAA_UNITS_4_TO_6: DaaMcqQuestion[] = [
  // =========================================================================
  // UNIT IV: Graph Algorithms, Network Optimization & Greedy Technique
  // =========================================================================

  // Topic 4.1: Graph Representations, BFS & DFS
  {
    id: 'daa-q91',
    number: 91,
    unitId: 'daa-unit-4',
    topicCode: '4.1',
    topicTitle: 'Graph Representations, BFS & DFS',
    prompt:
      'What is the time complexity of Breadth-First Search (BFS) and Depth-First Search (DFS) on a graph G = (V, E) represented using an adjacency list?',
    options: ['O(|E| log |V|)', 'O(|V|²)', 'O(|V| log |E|)', 'O(|V| + |E|)'],
    correctIndex: 3,
    explanation:
      'Each vertex is enqueued/visited once in O(|V|), and each adjacency list edge is scanned once (or twice if undirected) in O(|E|).',
    relatedTopicId: 'graph-bfs',
  },
  {
    id: 'daa-q92',
    number: 92,
    unitId: 'daa-unit-4',
    topicCode: '4.1',
    topicTitle: 'Graph Representations, BFS & DFS',
    prompt: 'In DFS of a directed graph G, which type of edge (u, v) proves the existence of a directed cycle?',
    options: ['Cross edge', 'Back edge', 'Forward edge', 'Tree edge'],
    correctIndex: 1,
    explanation:
      'A back edge connects vertex u to an ancestor v currently active on the recursion stack (gray state), forming a directed cycle.',
    relatedTopicId: 'graph-dfs',
  },
  {
    id: 'daa-q93',
    number: 93,
    unitId: 'daa-unit-4',
    topicCode: '4.1',
    topicTitle: 'Graph Representations, BFS & DFS',
    prompt:
      'When running BFS on an unweighted graph from source s, what property holds for the shortest-path distance d[v]?',
    options: [
      'Every non-tree edge connects vertices at identical depth',
      'Vertices are dequeued in non-decreasing order of d[v]',
      'BFS finds shortest paths even when edges have negative weights',
      'Queue size never exceeds the maximum vertex degree',
    ],
    correctIndex: 1,
    explanation:
      'BFS explores layer by layer, so the queue always contains vertices at distance k followed by vertices at distance k + 1.',
    relatedTopicId: 'graph-bfs',
  },
  {
    id: 'daa-q94',
    number: 94,
    unitId: 'daa-unit-4',
    topicCode: '4.1',
    topicTitle: 'Graph Representations, BFS & DFS',
    prompt:
      'For a sparse graph with |V| = 10,000 vertices and |E| = 25,000 edges, why is an adjacency list strongly preferred over an adjacency matrix?',
    options: [
      'Adjacency lists check edge existence (u, v) in O(1) time',
      'Adjacency matrices cannot represent directed weighted graphs',
      'Adjacency lists support matrix exponentiation directly',
      'Adjacency matrices waste Θ(|V|²) = 10^8 memory entries',
    ],
    correctIndex: 3,
    explanation:
      'An adjacency matrix requires |V|² = 10^8 entries regardless of edge count, whereas an adjacency list uses only O(|V| + |E|) memory.',
    relatedTopicId: 'graph-intro-representations',
  },
  {
    id: 'daa-q95',
    number: 95,
    unitId: 'daa-unit-4',
    topicCode: '4.1',
    topicTitle: 'Graph Representations, BFS & DFS',
    prompt: 'In an undirected graph, which DFS edge types can NEVER occur?',
    options: [
      'Tree edges and back edges',
      'Tree edges and bridge edges',
      'Back edges and self-loops',
      'Forward edges and cross edges',
    ],
    correctIndex: 3,
    explanation:
      'Because undirected edges are bidirectional, any edge to an already-visited vertex must go to an ancestor (back edge); forward and cross edges cannot exist.',
    relatedTopicId: 'graph-dfs',
  },

  // Topic 4.2: Topological Sort
  {
    id: 'daa-q96',
    number: 96,
    unitId: 'daa-unit-4',
    topicCode: '4.2',
    topicTitle: 'Topological Sort',
    prompt:
      'Which structural condition is both necessary and sufficient for a directed graph G to admit a valid Topological Sort?',
    options: [
      'Every vertex in G must have in-degree at least 1',
      'G must be strongly connected',
      'G must be a Directed Acyclic Graph (DAG)',
      'G must be bipartite with equal partition sizes',
    ],
    correctIndex: 2,
    explanation:
      'A linear ordering where every directed edge (u, v) has u before v exists if and only if G contains no directed cycles (is a DAG).',
    relatedTopicId: 'graph-dfs',
  },
  {
    id: 'daa-q97',
    number: 97,
    unitId: 'daa-unit-4',
    topicCode: '4.2',
    topicTitle: 'Topological Sort',
    prompt:
      'In DFS-based Topological Sort, how is the topological ordering constructed from vertex finishing times?',
    options: [
      'Order vertices by increasing out-degree',
      'Order vertices by decreasing discovery time',
      'Order vertices by decreasing finishing time',
      'Order vertices by increasing discovery time',
    ],
    correctIndex: 2,
    explanation:
      'A vertex finishes only after all vertices reachable from it have finished, so prepending finished vertices to a list gives reverse finishing order.',
    relatedTopicId: 'graph-dfs',
  },
  {
    id: 'daa-q98',
    number: 98,
    unitId: 'daa-unit-4',
    topicCode: '4.2',
    topicTitle: 'Topological Sort',
    prompt:
      "In Kahn's algorithm (BFS-based Topological Sort), what does it indicate if the algorithm terminates after outputting fewer than |V| vertices?",
    options: [
      'The graph contains at least one directed cycle',
      'Some vertices have zero out-degree',
      'Multiple valid topological orderings exist',
      'The graph is disconnected into multiple components',
    ],
    correctIndex: 0,
    explanation:
      "Vertices inside or reachable from a cycle never reach in-degree 0, so Kahn's queue empties before processing all |V| vertices.",
    relatedTopicId: 'graph-bfs',
  },
  {
    id: 'daa-q99',
    number: 99,
    unitId: 'daa-unit-4',
    topicCode: '4.2',
    topicTitle: 'Topological Sort',
    prompt: 'When is the topological ordering of a Directed Acyclic Graph (DAG) guaranteed to be unique?',
    options: [
      'When every vertex has out-degree at most 1',
      'When there is a Hamiltonian path visiting all vertices',
      'When the DAG contains a single source and single sink',
      'When the graph has |E| = |V| - 1 edges',
    ],
    correctIndex: 1,
    explanation:
      'A topological sort is unique iff every consecutive pair (v_i, v_(i+1)) in the ordering is connected by a directed edge, forming a Hamiltonian path.',
  },
  {
    id: 'daa-q100',
    number: 100,
    unitId: 'daa-unit-4',
    topicCode: '4.2',
    topicTitle: 'Topological Sort',
    prompt:
      "What is the time complexity of Kahn's Topological Sort algorithm using an adjacency list and a standard FIFO queue?",
    options: ['O(|V|²)', 'O(|V| + |E|)', 'O(|E| log |V|)', 'O(|V| log |V| + |E|)'],
    correctIndex: 1,
    explanation:
      "Computing initial in-degrees takes O(|V| + |E|), and each vertex is enqueued/dequeued once while decrementing each edge's target in-degree once.",
    relatedTopicId: 'graph-bfs',
  },

  // Topic 4.3: Greedy Approach & Fractional Knapsack
  {
    id: 'daa-q101',
    number: 101,
    unitId: 'daa-unit-4',
    topicCode: '4.3',
    topicTitle: 'Greedy Approach & Fractional Knapsack',
    prompt:
      "What is the 'Greedy Choice Property' that distinguishes Greedy algorithms from Dynamic Programming?",
    options: [
      'Optimal solutions require sorting inputs in ascending order',
      'A locally optimal choice leads to a globally optimal solution',
      'Subproblems overlap exponentially across recursive calls',
      'All feasible solutions must be enumerated before pruning',
    ],
    correctIndex: 1,
    explanation:
      'The greedy choice property guarantees we can commit to the best immediate choice without solving subproblems first or reconsidering later.',
  },
  {
    id: 'daa-q102',
    number: 102,
    unitId: 'daa-unit-4',
    topicCode: '4.3',
    topicTitle: 'Greedy Approach & Fractional Knapsack',
    prompt:
      'In the Fractional Knapsack problem, which greedy selection criterion guarantees the maximum total profit?',
    options: [
      'Select items in increasing order of weight w_i',
      'Select items in decreasing order of total value v_i',
      'Select items in increasing order of product v_i · w_i',
      'Select items in decreasing order of ratio v_i / w_i',
    ],
    correctIndex: 3,
    explanation:
      'Sorting by value per unit weight (v_i / w_i) maximizes profit gained per unit of knapsack capacity consumed.',
  },
  {
    id: 'daa-q103',
    number: 103,
    unitId: 'daa-unit-4',
    topicCode: '4.3',
    topicTitle: 'Greedy Approach & Fractional Knapsack',
    prompt:
      'What is the time complexity of solving Fractional Knapsack for n items using comparison-based sorting?',
    options: ['Θ(n log n)', 'Θ(n · W)', 'Θ(n)', 'Θ(n²)'],
    correctIndex: 0,
    explanation:
      'Sorting the n items by v_i / w_i takes Θ(n log n), followed by a single Θ(n) linear scan to fill the knapsack.',
  },
  {
    id: 'daa-q104',
    number: 104,
    unitId: 'daa-unit-4',
    topicCode: '4.3',
    topicTitle: 'Greedy Approach & Fractional Knapsack',
    prompt:
      'In the Activity Selection Problem (maximizing non-overlapping intervals on a single resource), which greedy rule is always optimal?',
    options: [
      'Pick the compatible activity with earliest finish time first',
      'Pick the activity with earliest start time first',
      'Pick the activity overlapping the fewest other activities',
      'Pick the activity with shortest duration first',
    ],
    correctIndex: 0,
    explanation:
      'Choosing the compatible activity that finishes earliest leaves the maximum remaining time window for subsequent activities.',
  },
  {
    id: 'daa-q105',
    number: 105,
    unitId: 'daa-unit-4',
    topicCode: '4.3',
    topicTitle: 'Greedy Approach & Fractional Knapsack',
    prompt:
      'Why does the greedy strategy fail for the 0/1 Knapsack problem while succeeding for Fractional Knapsack?',
    options: [
      'Sorting items destroys the original index ordering',
      'Indivisible items can leave unused capacity that lower-ratio items could fill',
      'Value-to-weight ratios are undefined for integer weights',
      '0/1 Knapsack lacks optimal substructure',
    ],
    correctIndex: 1,
    explanation:
      'Taking a high-ratio item in 0/1 Knapsack may leave gap space that cannot be partially filled, yielding lower total value than combining two slightly lower-ratio items.',
  },

  // Topic 4.4: Minimum Spanning Trees — Prim's & Kruskal's Algorithms
  {
    id: 'daa-q106',
    number: 106,
    unitId: 'daa-unit-4',
    topicCode: '4.4',
    topicTitle: "Minimum Spanning Trees — Prim's & Kruskal's Algorithms",
    prompt:
      'When all edge weights in a connected undirected graph G are strictly distinct, how many Minimum Spanning Trees (MSTs) does G have?',
    options: [
      'Depends on the starting vertex chosen',
      'Zero if negative weights exist',
      'Exactly one unique MST',
      'At least |V| - 1 distinct MSTs',
    ],
    correctIndex: 2,
    explanation:
      'By the Cut and Cycle properties, distinct edge weights ensure every cut has a unique lightest crossing edge, guaranteeing a unique MST.',
  },
  {
    id: 'daa-q107',
    number: 107,
    unitId: 'daa-unit-4',
    topicCode: '4.4',
    topicTitle: "Minimum Spanning Trees — Prim's & Kruskal's Algorithms",
    prompt:
      "What is the time complexity of Kruskal's algorithm on a graph with |V| vertices and |E| edges using Disjoint Set Union (Union-Find) with path compression and union by rank?",
    options: ['O(|E| + |V|)', 'O(|E| log |E|)', 'O(|V|²)', 'O(|V| log |E|)'],
    correctIndex: 1,
    explanation:
      'Sorting |E| edges takes O(|E| log |E|) = O(|E| log |V|), while |E| Find/Union operations take O(|E| α(|V|)) ≈ O(|E|).',
  },
  {
    id: 'daa-q108',
    number: 108,
    unitId: 'daa-unit-4',
    topicCode: '4.4',
    topicTitle: "Minimum Spanning Trees — Prim's & Kruskal's Algorithms",
    prompt:
      'For a dense graph where |E| = Θ(|V|²), which MST implementation achieves the best asymptotic performance without Fibonacci heaps?',
    options: [
      "Prim's algorithm using a binary min-heap",
      "Kruskal's algorithm using merge sort",
      "Prim's algorithm using an unsorted array for key values",
      "Boruvka's algorithm with edge list scanning",
    ],
    correctIndex: 2,
    explanation:
      "Array-based Prim's runs in O(|V|²) time, beating binary-heap Prim's O(|E| log |V|) = O(|V|² log |V|) and Kruskal's O(|V|² log |V|) on dense graphs.",
  },
  {
    id: 'daa-q109',
    number: 109,
    unitId: 'daa-unit-4',
    topicCode: '4.4',
    topicTitle: "Minimum Spanning Trees — Prim's & Kruskal's Algorithms",
    prompt: "How do Prim's and Kruskal's algorithms differ in how they grow the Minimum Spanning Tree?",
    options: [
      "Prim's avoids greedy choices; Kruskal's uses dynamic programming",
      "Prim's works on directed graphs; Kruskal's works only on undirected graphs",
      "Prim's sorts all edges globally; Kruskal's uses BFS layers",
      "Prim's grows a single connected tree; Kruskal's merges a forest of trees",
    ],
    correctIndex: 3,
    explanation:
      "Prim's expands a single tree from a root vertex by adding the lightest cut edge, whereas Kruskal's inspects edges globally in increasing weight order, merging disconnected components.",
  },
  {
    id: 'daa-q110',
    number: 110,
    unitId: 'daa-unit-4',
    topicCode: '4.4',
    topicTitle: "Minimum Spanning Trees — Prim's & Kruskal's Algorithms",
    prompt:
      'If a constant c > 0 is added to EVERY edge weight in a connected graph G, how does the Minimum Spanning Tree change?',
    options: [
      'The MST shifts toward paths with fewer hops',
      "Kruskal's and Prim's produce different spanning trees",
      'The set of MST edges remains completely unchanged',
      'Edges with negative original weights become excluded',
    ],
    correctIndex: 2,
    explanation:
      "Every spanning tree has exactly |V| - 1 edges, so every tree's total weight increases by the identical constant c(|V| - 1), preserving relative order.",
  },

  // Topic 4.5: Single-Source Shortest Paths (Dijkstra & Bellman-Ford)
  {
    id: 'daa-q111',
    number: 111,
    unitId: 'daa-unit-4',
    topicCode: '4.5',
    topicTitle: 'Single-Source Shortest Paths (Dijkstra & Bellman-Ford)',
    prompt:
      "Why can Dijkstra's algorithm produce an incorrect shortest path if the graph contains negative-weight edges?",
    options: [
      'Adjacency lists store negative weights as unsigned integers',
      'Once a vertex is popped, Dijkstra assumes its distance is final',
      'Priority queues cannot compare negative floating-point keys',
      'Negative edges always create infinite negative-weight cycles',
    ],
    correctIndex: 1,
    explanation:
      "Dijkstra relies on the invariant that adding edges never decreases path length; a negative edge later can shorten an already finalized vertex's distance.",
    relatedTopicId: 'dijkstra-algorithm',
  },
  {
    id: 'daa-q112',
    number: 112,
    unitId: 'daa-unit-4',
    topicCode: '4.5',
    topicTitle: 'Single-Source Shortest Paths (Dijkstra & Bellman-Ford)',
    prompt:
      "What is the time complexity of Dijkstra's algorithm using a binary min-heap on a graph with |V| vertices and |E| edges?",
    options: ['O(|V|²)', 'O(|E| + |V| log |E|)', 'O(|V| · |E|)', 'O((|V| + |E|) log |V|)'],
    correctIndex: 3,
    explanation:
      '|V| extract-min operations and up to |E| decrease-key operations each cost O(log |V|) in a binary heap.',
    relatedTopicId: 'dijkstra-algorithm',
  },
  {
    id: 'daa-q113',
    number: 113,
    unitId: 'daa-unit-4',
    topicCode: '4.5',
    topicTitle: 'Single-Source Shortest Paths (Dijkstra & Bellman-Ford)',
    prompt:
      'In the Bellman-Ford algorithm, how many passes of relaxing all |E| edges are needed before checking for a negative-weight cycle?',
    options: ['|V| - 1 passes', '|V| passes', '|E| - 1 passes', 'log₂ |V| passes'],
    correctIndex: 0,
    explanation:
      'Any simple shortest path has at most |V| - 1 edges; if any edge can still be relaxed on the |V|-th pass, a negative cycle is reachable.',
    relatedTopicId: 'bellman-ford-algorithm',
  },
  {
    id: 'daa-q114',
    number: 114,
    unitId: 'daa-unit-4',
    topicCode: '4.5',
    topicTitle: 'Single-Source Shortest Paths (Dijkstra & Bellman-Ford)',
    prompt:
      'How can Single-Source Shortest Paths in a Directed Acyclic Graph (DAG) be solved in optimal O(|V| + |E|) time even with negative edge weights?',
    options: [
      'Relax edges in topological order of the vertices',
      'Run BFS from the source ignoring edge weights first',
      "Use Kruskal's algorithm to extract the shortest path tree",
      "Run Dijkstra's algorithm after adding a large constant to edges",
    ],
    correctIndex: 0,
    explanation:
      'Processing vertices in topological order guarantees all incoming paths to a vertex are finalized before its outgoing edges are relaxed.',
    relatedTopicId: 'bellman-ford-algorithm',
  },
  {
    id: 'daa-q115',
    number: 115,
    unitId: 'daa-unit-4',
    topicCode: '4.5',
    topicTitle: 'Single-Source Shortest Paths (Dijkstra & Bellman-Ford)',
    prompt:
      'If a constant c > 0 is added to every edge weight in a graph, does the shortest path between vertices s and t remain the same?',
    options: [
      'Yes, provided the graph is undirected and connected',
      "Only if Dijkstra's algorithm is used instead of Bellman-Ford",
      'No, because paths with more edges incur larger total penalty c·k',
      'Yes, adding a constant preserves all shortest paths',
    ],
    correctIndex: 2,
    explanation:
      'A path with k edges increases in weight by k·c, so a 3-edge path of weight 10 (10+3c) can become worse than a 1-edge path of weight 11 (11+c) for c = 2.',
    relatedTopicId: 'dijkstra-algorithm',
  },

  // Topic 4.6: All-Pairs Shortest Paths (Floyd-Warshall Algorithm)
  {
    id: 'daa-q116',
    number: 116,
    unitId: 'daa-unit-4',
    topicCode: '4.6',
    topicTitle: 'All-Pairs Shortest Paths (Floyd-Warshall Algorithm)',
    prompt:
      'What is the Dynamic Programming state transition used in the Floyd-Warshall algorithm when considering intermediate vertex k?',
    options: [
      'dist[i][j] = min(dist[i][j], dist[i][k] · dist[k][j])',
      'dist[i][j] = max(dist[i][j], dist[i][k] + dist[k][j])',
      'dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])',
      'dist[i][j] = min(dist[i][k], dist[k][j])',
    ],
    correctIndex: 2,
    explanation:
      'Floyd-Warshall checks whether routing from i to j through intermediate vertex k yields a shorter path than using only vertices {1..k-1}.',
    relatedTopicId: 'floyd-warshall-algorithm',
  },
  {
    id: 'daa-q117',
    number: 117,
    unitId: 'daa-unit-4',
    topicCode: '4.6',
    topicTitle: 'All-Pairs Shortest Paths (Floyd-Warshall Algorithm)',
    prompt:
      'In the triple-nested loop of Floyd-Warshall, why MUST the loop over intermediate vertex `k` be the outermost loop?',
    options: [
      'Because adjacency matrices are stored in row-major order',
      'To keep memory usage at O(|V|²) instead of O(|V|³)',
      'So dist[i][k] and dist[k][j] already include paths via {1..k-1}',
      'To prevent negative cycles from causing integer underflow',
    ],
    correctIndex: 2,
    explanation:
      'Placing i or j outermost updates pairs prematurely before shorter subpaths through earlier intermediate vertices k have been computed.',
    relatedTopicId: 'floyd-warshall-algorithm',
  },
  {
    id: 'daa-q118',
    number: 118,
    unitId: 'daa-unit-4',
    topicCode: '4.6',
    topicTitle: 'All-Pairs Shortest Paths (Floyd-Warshall Algorithm)',
    prompt:
      'How does the Floyd-Warshall algorithm detect the presence of a negative-weight cycle in a graph?',
    options: [
      'At least one diagonal entry dist[i][i] becomes negative (< 0)',
      'Every entry in row 0 equals infinity upon completion',
      'Any entry dist[i][j] becomes smaller than -|V|',
      'The matrix becomes asymmetric after |V| iterations',
    ],
    correctIndex: 0,
    explanation:
      'A negative path from vertex i back to itself (dist[i][i] < 0) directly indicates a negative-weight cycle.',
    relatedTopicId: 'floyd-warshall-algorithm',
  },
  {
    id: 'daa-q119',
    number: 119,
    unitId: 'daa-unit-4',
    topicCode: '4.6',
    topicTitle: 'All-Pairs Shortest Paths (Floyd-Warshall Algorithm)',
    prompt: 'What are the time and space complexities of the Floyd-Warshall algorithm on a graph with |V| vertices?',
    options: [
      'Time Θ(|V| · |E|), Space Θ(|V| + |E|)',
      'Time Θ(|V|³), Space Θ(|V|³)',
      'Time Θ(|V|² log |V|), Space Θ(|V|²)',
      'Time Θ(|V|³), Space Θ(|V|²)',
    ],
    correctIndex: 3,
    explanation:
      'Three nested loops of size |V| run in Θ(|V|³) time, and updating the distance matrix in-place uses Θ(|V|²) space.',
    relatedTopicId: 'floyd-warshall-algorithm',
  },
  {
    id: 'daa-q120',
    number: 120,
    unitId: 'daa-unit-4',
    topicCode: '4.6',
    topicTitle: 'All-Pairs Shortest Paths (Floyd-Warshall Algorithm)',
    prompt:
      "For a sparse graph where |E| = O(|V|), which algorithm solves All-Pairs Shortest Paths asymptotically faster than Floyd-Warshall's Θ(|V|³)?",
    options: [
      "Warshall's transitive closure algorithm in O(|V|³)",
      'Standard Bellman-Ford run from every vertex in O(|V|²|E|)',
      "Kruskal's MST algorithm",
      "Johnson's algorithm in O(|V|² log |V| + |V||E|)",
    ],
    correctIndex: 3,
    explanation:
      "Johnson's algorithm reweights edges via one Bellman-Ford pass and runs |V| binary-heap Dijkstras, achieving O(|V|² log |V|) on sparse graphs.",
    relatedTopicId: 'floyd-warshall-algorithm',
  },

  // =========================================================================
  // UNIT V: Transform-and-Conquer & Advanced Algorithmic Techniques
  // =========================================================================

  // Topic 5.1: Transform-and-Conquer & Balanced Search Trees (AVL & Red-Black Trees)
  {
    id: 'daa-q121',
    number: 121,
    unitId: 'daa-unit-5',
    topicCode: '5.1',
    topicTitle: 'Transform-and-Conquer & Balanced Search Trees (AVL & Red-Black Trees)',
    prompt:
      'Which Transform-and-Conquer category best describes sorting an array first in O(n log n) so that duplicate elements can be detected in a single O(n) pass?',
    options: [
      'Representation change',
      'Problem reduction',
      'State-space linearization',
      'Instance simplification (presorting)',
    ],
    correctIndex: 3,
    explanation:
      'Presorting transforms an unsorted input instance into an easier sorted instance where identical elements become adjacent.',
  },
  {
    id: 'daa-q122',
    number: 122,
    unitId: 'daa-unit-5',
    topicCode: '5.1',
    topicTitle: 'Transform-and-Conquer & Balanced Search Trees (AVL & Red-Black Trees)',
    prompt:
      'In an AVL tree, what is the permissible range for the balance factor `height(left) - height(right)` of every node?',
    options: ['{0, 1}', '{-1, +1}', '{-2, -1, 0, +1, +2}', '{-1, 0, +1}'],
    correctIndex: 3,
    explanation:
      'An AVL tree enforces strict height balance where left and right subtrees of every node differ in height by at most 1.',
    relatedTopicId: 'bst-intro-search',
  },
  {
    id: 'daa-q123',
    number: 123,
    unitId: 'daa-unit-5',
    topicCode: '5.1',
    topicTitle: 'Transform-and-Conquer & Balanced Search Trees (AVL & Red-Black Trees)',
    prompt:
      'When inserting a key into an AVL tree causes a Left-Right (LR) imbalance at node Z, which sequence of rotations restores balance?',
    options: [
      "Left rotation on Z's left child, then right rotation at Z",
      'Single right rotation at Z',
      "Right rotation on Z's right child, then left rotation at Z",
      'Single left rotation at Z',
    ],
    correctIndex: 0,
    explanation:
      'An LR imbalance first rotates left on the left child to convert into an LL case, followed by a right rotation at the unbalanced ancestor Z.',
  },
  {
    id: 'daa-q124',
    number: 124,
    unitId: 'daa-unit-5',
    topicCode: '5.1',
    topicTitle: 'Transform-and-Conquer & Balanced Search Trees (AVL & Red-Black Trees)',
    prompt:
      'How many rotations are required in the worst case after an insertion vs. a deletion in an AVL tree?',
    options: [
      'Insertion: O(log n) rotations; Deletion: O(1) rotations',
      'Both Insertion and Deletion: O(log n) rotations',
      'Insertion: O(1) rotations; Deletion: O(log n) rotations',
      'Both Insertion and Deletion: O(1) rotations',
    ],
    correctIndex: 2,
    explanation:
      "A single or double rotation after insertion restores the subtree's original height, stopping propagation; deletion can shorten subtrees and trigger rotations all the way up to the root.",
  },
  {
    id: 'daa-q125',
    number: 125,
    unitId: 'daa-unit-5',
    topicCode: '5.1',
    topicTitle: 'Transform-and-Conquer & Balanced Search Trees (AVL & Red-Black Trees)',
    prompt:
      'Why are Red-Black Trees often preferred over AVL Trees in standard library containers (such as C++ `std::map`)?',
    options: [
      'Red-Black Trees require zero color or height metadata per node',
      'Red-Black Trees perform at most 2 rotations on insert and 3 on delete',
      'Red-Black Trees achieve strictly faster O(1) search lookups',
      'Red-Black Trees guarantee minimum possible tree height log₂(n+1)',
    ],
    correctIndex: 1,
    explanation:
      'Red-Black Trees relax height balance (height ≤ 2 log₂(n+1)), requiring fewer rotations during frequent insertions and deletions.',
  },

  // Topic 5.2: Counting Sort
  {
    id: 'daa-q126',
    number: 126,
    unitId: 'daa-unit-5',
    topicCode: '5.2',
    topicTitle: 'Counting Sort',
    prompt:
      'What are the time and auxiliary space complexities of Counting Sort for n integers in the range [0, k]?',
    options: [
      'Time Θ(n · k), Space Θ(n)',
      'Time Θ(n + k), Space Θ(1)',
      'Time Θ(n log k), Space Θ(k)',
      'Time Θ(n + k), Space Θ(n + k)',
    ],
    correctIndex: 3,
    explanation:
      'Counting frequencies and prefix sums takes Θ(n + k) time, using a count array of size k + 1 and output array of size n.',
  },
  {
    id: 'daa-q127',
    number: 127,
    unitId: 'daa-unit-5',
    topicCode: '5.2',
    topicTitle: 'Counting Sort',
    prompt:
      'In standard Counting Sort, why does the placement loop iterate backwards from `i = n - 1` down to `0`?',
    options: [
      'To reduce auxiliary space from Θ(n + k) to Θ(k)',
      'To avoid negative array indexing when count[x] reaches zero',
      'To preserve stability (relative order of equal keys)',
      'To sort elements in descending order automatically',
    ],
    correctIndex: 2,
    explanation:
      'Since prefix sums store the rightmost final index for each key, placing items from right to left keeps later occurrences at higher indices, ensuring stability.',
  },
  {
    id: 'daa-q128',
    number: 128,
    unitId: 'daa-unit-5',
    topicCode: '5.2',
    topicTitle: 'Counting Sort',
    prompt:
      'Why does Counting Sort bypass the Ω(n log n) lower bound of comparison-based sorting algorithms?',
    options: [
      'It assumes input arrays are already partially sorted',
      'It executes comparisons in parallel using SIMD registers',
      'It uses randomized pivot selection to split keys',
      'It uses key values directly as array indices instead of comparisons',
    ],
    correctIndex: 3,
    explanation:
      'The Ω(n log n) decision-tree bound applies only to algorithms that gain order information solely via pairwise comparisons.',
  },
  {
    id: 'daa-q129',
    number: 129,
    unitId: 'daa-unit-5',
    topicCode: '5.2',
    topicTitle: 'Counting Sort',
    prompt: 'When does Counting Sort become impractical compared to Merge Sort or Quick Sort?',
    options: [
      'When the input contains many duplicate integer values',
      'When stability of equal elements is strictly required',
      'When the key range k is vastly larger than n (e.g., k = n³)',
      'When input integers include zero or negative offsets',
    ],
    correctIndex: 2,
    explanation:
      'If k = n³, allocating and zeroing a count array of size k takes Θ(n³) time and space, far worse than Θ(n log n).',
  },
  {
    id: 'daa-q130',
    number: 130,
    unitId: 'daa-unit-5',
    topicCode: '5.2',
    topicTitle: 'Counting Sort',
    prompt:
      'How can Counting Sort be adapted to sort integers in an arbitrary negative-to-positive range [minVal, maxVal]?',
    options: [
      'Multiply all elements by -1 before counting',
      'Separate negative numbers into a binary heap first',
      'Shift indices by subtracting minVal: index = arr[i] - minVal',
      'Square all elements first and take square roots after',
    ],
    correctIndex: 2,
    explanation:
      'Subtracting minVal maps [minVal, maxVal] cleanly onto 0-based array indices [0, maxVal - minVal].',
  },

  // Topic 5.3: Radix Sort
  {
    id: 'daa-q131',
    number: 131,
    unitId: 'daa-unit-5',
    topicCode: '5.3',
    topicTitle: 'Radix Sort',
    prompt:
      'Why MUST the digit-by-digit subroutine used inside LSD (Least Significant Digit) Radix Sort be a stable sorting algorithm?',
    options: [
      'To prevent overflow when computing powers of the radix b',
      'So ties at a higher digit retain the ordering established by lower digits',
      'To guarantee O(1) auxiliary space across all passes',
      'Because unstable sorts cannot handle base-10 digits',
    ],
    correctIndex: 1,
    explanation:
      'When two numbers share the same current digit, stability preserves their relative order determined by all previously processed less-significant digits.',
  },
  {
    id: 'daa-q132',
    number: 132,
    unitId: 'daa-unit-5',
    topicCode: '5.3',
    topicTitle: 'Radix Sort',
    prompt:
      'What is the time complexity of LSD Radix Sort on n integers with d digits in base b, using Counting Sort as the subroutine?',
    options: ['Θ(n · d log b)', 'Θ(b(n + d))', 'Θ(n + d^b)', 'Θ(d(n + b))'],
    correctIndex: 3,
    explanation:
      'There are d passes over the array, and each Counting Sort pass takes Θ(n + b) time.',
  },
  {
    id: 'daa-q133',
    number: 133,
    unitId: 'daa-unit-5',
    topicCode: '5.3',
    topicTitle: 'Radix Sort',
    prompt:
      'Given n integers in the range [0, n³ - 1], what choice of base b allows Radix Sort to sort them in Θ(n) worst-case time?',
    options: ['b = 2', 'b = n³', 'b = n', 'b = 10'],
    correctIndex: 2,
    explanation:
      'In base b = n, numbers up to n³ - 1 have d = log_n(n³) = 3 digits, giving Θ(3(n + n)) = Θ(n) time.',
  },
  {
    id: 'daa-q134',
    number: 134,
    unitId: 'daa-unit-5',
    topicCode: '5.3',
    topicTitle: 'Radix Sort',
    prompt: 'How does MSD (Most Significant Digit) Radix Sort differ from LSD Radix Sort?',
    options: [
      'MSD does not require any bucket or count arrays',
      'MSD requires strictly fewer passes than LSD on fixed-width integers',
      'MSD only works on floating-point numbers',
      'MSD processes digits left-to-right and recurses on digit buckets',
    ],
    correctIndex: 3,
    explanation:
      'MSD partitions elements by their leading digit first and recursively sorts each resulting bucket independently.',
  },
  {
    id: 'daa-q135',
    number: 135,
    unitId: 'daa-unit-5',
    topicCode: '5.3',
    topicTitle: 'Radix Sort',
    prompt:
      'When sorting 32-bit unsigned integers using Radix Sort, why is base b = 256 (8 bits per pass) typically faster in practice than base b = 10?',
    options: [
      'Base 256 reduces the number of passes to 4 and uses bitwise shifts',
      'Base 10 requires recursive floating-point division trees',
      'Base 10 violates stability for numbers with leading zeros',
      'Base 256 eliminates the need for prefix sum computation',
    ],
    correctIndex: 0,
    explanation:
      '32 / 8 = 4 passes (vs. 10 passes in base 10), and extracting a byte uses fast `(x >> shift) & 0xFF` bitwise operations instead of modulo/division.',
  },

  // Topic 5.4: Bucket Sort
  {
    id: 'daa-q136',
    number: 136,
    unitId: 'daa-unit-5',
    topicCode: '5.4',
    topicTitle: 'Bucket Sort',
    prompt:
      'Under what input distribution assumption does Bucket Sort achieve Θ(n) expected (average-case) time complexity?',
    options: [
      'Input elements are drawn uniformly and independently over [0, 1)',
      'Input elements are already sorted in ascending order',
      'Input contains at most √n distinct integer keys',
      'Input variance is unbounded across exponential scales',
    ],
    correctIndex: 0,
    explanation:
      'Uniform distribution over [0, 1) scatters n elements evenly across n buckets so expected squared bucket size E[n_i²] = O(1).',
  },
  {
    id: 'daa-q137',
    number: 137,
    unitId: 'daa-unit-5',
    topicCode: '5.4',
    topicTitle: 'Bucket Sort',
    prompt:
      'What is the worst-case time complexity of Bucket Sort when all n input elements cluster into a single bucket sorted with Insertion Sort?',
    options: ['Θ(n²)', 'Θ(n log n)', 'Θ(n)', 'Θ(n√n)'],
    correctIndex: 0,
    explanation:
      'If all n elements fall into one bucket, sorting that bucket with Insertion Sort degrades to Θ(n²).',
  },
  {
    id: 'daa-q138',
    number: 138,
    unitId: 'daa-unit-5',
    topicCode: '5.4',
    topicTitle: 'Bucket Sort',
    prompt:
      'How can Bucket Sort be modified to guarantee O(n log n) worst-case time even on adversarial skewed inputs while keeping Θ(n) average time?',
    options: [
      'Use Counting Sort inside every floating-point bucket',
      'Sort each individual bucket using Merge Sort or Heap Sort',
      'Double the number of buckets whenever a collision occurs',
      'Discard elements that land in overloaded buckets',
    ],
    correctIndex: 1,
    explanation:
      'Using an O(m log m) sort per bucket guarantees O(n log n) worst-case when m = n, while still taking O(1) on buckets of size O(1).',
  },
  {
    id: 'daa-q139',
    number: 139,
    unitId: 'daa-unit-5',
    topicCode: '5.4',
    topicTitle: 'Bucket Sort',
    prompt:
      'Given n floating-point numbers uniformly distributed in [0, 1) and n buckets indexed 0 to n - 1, which formula maps value x to its bucket index?',
    options: ['⌈x / n⌉', '⌊n / x⌋', '⌊x · (n - 1)⌋', '⌊n · x⌋'],
    correctIndex: 3,
    explanation:
      'For x ∈ [0, 1), multiplying by n gives [0, n), whose floor lands uniformly in {0, 1, ..., n - 1}.',
  },
  {
    id: 'daa-q140',
    number: 140,
    unitId: 'daa-unit-5',
    topicCode: '5.4',
    topicTitle: 'Bucket Sort',
    prompt: 'Is Bucket Sort a stable sorting algorithm?',
    options: [
      'No, because concatenating buckets reverses equal keys',
      'Never, because hash collisions scramble element order',
      'Yes, if elements append to buckets in order and bucket sort is stable',
      'Only when the number of buckets equals max(arr) + 1',
    ],
    correctIndex: 2,
    explanation:
      'Appending elements sequentially into buckets and sorting each bucket with a stable sort (like Insertion Sort) preserves overall stability.',
  },

  // Topic 5.5: Monotonic Stack & Monotonic Queue
  {
    id: 'daa-q141',
    number: 141,
    unitId: 'daa-unit-5',
    topicCode: '5.5',
    topicTitle: 'Monotonic Stack & Monotonic Queue',
    prompt:
      'What is the amortized time complexity of processing an array of n elements using a Monotonic Stack (e.g., Next Greater Element)?',
    options: ['Θ(n log n)', 'Θ(n)', 'Θ(n√n)', 'Θ(n²)'],
    correctIndex: 1,
    explanation:
      'Each of the n elements is pushed onto the stack at most once and popped at most once, bounding total stack operations to 2n = Θ(n).',
    relatedTopicId: 'stack-intro-representation',
  },
  {
    id: 'daa-q142',
    number: 142,
    unitId: 'daa-unit-5',
    topicCode: '5.5',
    topicTitle: 'Monotonic Stack & Monotonic Queue',
    prompt:
      "In the 'Largest Rectangle in Histogram' problem, what invariant does the Monotonic Stack maintain over bar indices?",
    options: [
      'Prefix sums of bar widths in ascending order',
      'Non-decreasing bar heights from bottom to top',
      'Alternating local maxima and local minima heights',
      'Strictly decreasing bar heights from bottom to top',
    ],
    correctIndex: 1,
    explanation:
      'Maintaining non-decreasing heights allows us to pop a taller bar when a shorter bar arrives, immediately identifying both its left and right boundaries.',
    relatedTopicId: 'stack-push-pop',
  },
  {
    id: 'daa-q143',
    number: 143,
    unitId: 'daa-unit-5',
    topicCode: '5.5',
    topicTitle: 'Monotonic Stack & Monotonic Queue',
    prompt:
      "Which data structure underlies a Monotonic Queue to solve the 'Sliding Window Maximum' problem of size k over an array of length n in O(n) time?",
    options: [
      'Binary Max-Heap',
      'Fenwick Tree (Binary Indexed Tree)',
      'Double-Ended Queue (Deque)',
      'Circular Singly Linked List',
    ],
    correctIndex: 2,
    explanation:
      'A deque allows O(1) removal of out-of-window indices from the front and O(1) eviction of smaller dominated elements from the back.',
    relatedTopicId: 'deques',
  },
  {
    id: 'daa-q144',
    number: 144,
    unitId: 'daa-unit-5',
    topicCode: '5.5',
    topicTitle: 'Monotonic Stack & Monotonic Queue',
    prompt:
      "When solving 'Next Greater Element' from right to left using a monotonic stack, which elements are popped before pushing `arr[i]`?",
    options: [
      'All elements strictly greater than arr[i]',
      'All elements at even indices in the array',
      'All elements less than or equal to arr[i]',
      'Only the single top element regardless of its value',
    ],
    correctIndex: 2,
    explanation:
      'Any element ≤ arr[i] to the right of i is blocked by arr[i] and can never be the next greater element for any index further left.',
    relatedTopicId: 'stack-push-pop',
  },
  {
    id: 'daa-q145',
    number: 145,
    unitId: 'daa-unit-5',
    topicCode: '5.5',
    topicTitle: 'Monotonic Stack & Monotonic Queue',
    prompt:
      'In Sliding Window Maximum with a Monotonic Deque, why must indices (rather than raw values) be stored inside the deque?',
    options: [
      'To sort duplicate values by their original array positions',
      'Because negative numbers cannot be pushed onto a deque',
      'Values cannot be compared in O(1) time without pointers',
      'To detect when the front maximum expires outside the window [i-k+1, i]',
    ],
    correctIndex: 3,
    explanation:
      'Storing indices lets the algorithm check `deque.front() <= i - k` in O(1) time to evict expired elements.',
    relatedTopicId: 'deques',
  },

  // Topic 5.6: Two-Pointers Technique
  {
    id: 'daa-q146',
    number: 146,
    unitId: 'daa-unit-5',
    topicCode: '5.6',
    topicTitle: 'Two-Pointers Technique',
    prompt:
      'Given a sorted array of n integers, how does the opposite-ends Two-Pointers technique find a pair summing to target T in O(n) time?',
    options: [
      'Move left pointer right if sum < T; move right pointer left if sum > T',
      'Move left pointer right if sum > T; move right pointer left if sum < T',
      'Binary search for T - arr[i] from both ends simultaneously',
      'Advance both pointers together by one step on every mismatch',
    ],
    correctIndex: 0,
    explanation:
      'Because the array is sorted, increasing L increases the sum and decreasing R decreases the sum, safely ruling out an entire row/column per step.',
  },
  {
    id: 'daa-q147',
    number: 147,
    unitId: 'daa-unit-5',
    topicCode: '5.6',
    topicTitle: 'Two-Pointers Technique',
    prompt:
      "In the 'Container With Most Water' problem (maximizing min(h[L], h[R]) * (R - L)), why is moving the pointer with the SHORTER line guaranteed not to miss the optimal solution?",
    options: [
      'Heights are guaranteed to be unimodal from left to right',
      'The taller line always equals the global maximum height',
      'Any narrower container using the shorter line has strictly smaller area',
      'Moving the taller line increases width (R - L) by one',
    ],
    correctIndex: 2,
    explanation:
      'Area is capped by min(h[L], h[R]); keeping the shorter line while shrinking width (R - L) can never yield a larger area.',
  },
  {
    id: 'daa-q148',
    number: 148,
    unitId: 'daa-unit-5',
    topicCode: '5.6',
    topicTitle: 'Two-Pointers Technique',
    prompt:
      "What is the time and auxiliary space complexity of the 'Expand Around Center' Two-Pointer approach for Longest Palindromic Substring on a string of length n?",
    options: [
      'Time O(n²), Space O(n²)',
      'Time O(n), Space O(n)',
      'Time O(n²), Space O(1)',
      'Time O(n log n), Space O(1)',
    ],
    correctIndex: 2,
    explanation:
      'There are 2n - 1 possible centers (single characters and between-character gaps), and expanding outward takes O(n) time with O(1) extra variables.',
  },
  {
    id: 'daa-q149',
    number: 149,
    unitId: 'daa-unit-5',
    topicCode: '5.6',
    topicTitle: 'Two-Pointers Technique',
    prompt:
      "In Floyd's Tortoise and Hare (fast/slow two-pointer) algorithm for cycle detection in a linked list, if fast moves 2 steps and slow moves 1 step, what happens when a cycle of length C exists?",
    options: [
      'They meet at the exact cycle entry node on the first pass',
      'Fast overtakes slow inside the cycle within at most C steps',
      'Fast skips over slow whenever cycle length C is odd',
      'Slow reaches the tail null pointer before fast enters the cycle',
    ],
    correctIndex: 1,
    explanation:
      'Once both pointers are inside the cycle, the distance between fast and slow decreases by 1 step per iteration, guaranteeing collision within C steps.',
    relatedTopicId: 'singly-linked-list-traversal',
  },
  {
    id: 'daa-q150',
    number: 150,
    unitId: 'daa-unit-5',
    topicCode: '5.6',
    topicTitle: 'Two-Pointers Technique',
    prompt:
      "In the '3Sum' problem (finding all unique triplets summing to zero in an array of length n), what is the optimal time complexity using sorting plus Two Pointers?",
    options: ['O(n log n)', 'O(n³)', 'O(n²)', 'O(n² log n)'],
    correctIndex: 2,
    explanation:
      'Sorting takes O(n log n), and fixing each of the n elements while running an O(n) two-pointer scan on the remainder yields O(n²).',
  },

  // =========================================================================
  // UNIT VI: Backtracking, Branch & Bound, Approximation & Complexity Classes
  // =========================================================================

  // Topic 6.1: Backtracking (n-Queens, Hamiltonian Circuit & Subset-Sum)
  {
    id: 'daa-q151',
    number: 151,
    unitId: 'daa-unit-6',
    topicCode: '6.1',
    topicTitle: 'Backtracking (n-Queens, Hamiltonian Circuit & Subset-Sum)',
    prompt:
      'How does Backtracking prune the state-space search tree compared to exhaustive brute-force enumeration?',
    options: [
      'It uses linear programming bounds to sort sibling nodes',
      'It samples random paths using Monte Carlo heuristics',
      'It converts exponential recursion into polynomial tabulation',
      'It abandons a partial candidate immediately when constraints fail',
    ],
    correctIndex: 3,
    explanation:
      'Backtracking constructs solutions incrementally and backtracks as soon as a partial assignment violates problem constraints (bounding function).',
    relatedTopicId: 'recursion-intro',
  },
  {
    id: 'daa-q152',
    number: 152,
    unitId: 'daa-unit-6',
    topicCode: '6.1',
    topicTitle: 'Backtracking (n-Queens, Hamiltonian Circuit & Subset-Sum)',
    prompt:
      'In the n-Queens problem placing one queen per row, how can diagonal conflicts between positions (r₁, c₁) and (r₂, c₂) be tested in O(1) time?',
    options: [
      'Check if gcd(r₁ - r₂, c₁ - c₂) == 1',
      'Check if r₁ + c₁ == r₂ + c₂ or r₁ - c₁ == r₂ - c₂',
      'Check if |r₁ - r₂| + |c₁ - c₂| == 2',
      'Check if (r₁ · c₁) == (r₂ · c₂)',
    ],
    correctIndex: 1,
    explanation:
      'Cells on the same anti-diagonal share constant (row + col), and cells on the same main diagonal share constant (row - col).',
  },
  {
    id: 'daa-q153',
    number: 153,
    unitId: 'daa-unit-6',
    topicCode: '6.1',
    topicTitle: 'Backtracking (n-Queens, Hamiltonian Circuit & Subset-Sum)',
    prompt: 'For which values of n ≥ 1 does the n-Queens problem have NO valid solution?',
    options: [
      'n = 2 and n = 3 only',
      'All odd values of n > 1',
      'All powers of 2 greater than 1',
      'n = 2, n = 3, and n = 5',
    ],
    correctIndex: 0,
    explanation:
      'For n = 1 there is 1 trivial solution; for n = 2 and n = 3 no valid placement exists; for all n ≥ 4 at least one solution exists.',
  },
  {
    id: 'daa-q154',
    number: 154,
    unitId: 'daa-unit-6',
    topicCode: '6.1',
    topicTitle: 'Backtracking (n-Queens, Hamiltonian Circuit & Subset-Sum)',
    prompt:
      'In the Subset-Sum backtracking algorithm on positive integers sorted in ascending order, when can we prune a branch at partial sum `currSum` with next element `w[i]` and target `M`?',
    options: [
      'When w[i] > M / 2',
      'When currSum + w[i] == M',
      'When remaining elements exceed n / 2',
      'When currSum + w[i] > M',
    ],
    correctIndex: 3,
    explanation:
      'Since all weights are positive and sorted ascending, if adding the smallest remaining item w[i] already exceeds M, no deeper extension can sum to M.',
  },
  {
    id: 'daa-q155',
    number: 155,
    unitId: 'daa-unit-6',
    topicCode: '6.1',
    topicTitle: 'Backtracking (n-Queens, Hamiltonian Circuit & Subset-Sum)',
    prompt: 'What distinguishes a Hamiltonian Circuit from an Eulerian Circuit in a graph G?',
    options: [
      'Hamiltonian allows repeated vertices; Eulerian forbids repeated vertices',
      'Hamiltonian is solvable in O(|V| + |E|); Eulerian is NP-Complete',
      'Hamiltonian visits every vertex once; Eulerian traverses every edge once',
      'Hamiltonian applies only to trees; Eulerian applies to cyclic graphs',
    ],
    correctIndex: 2,
    explanation:
      'An Eulerian circuit traverses each edge once (checkable in linear time via vertex degrees), whereas a Hamiltonian circuit visits each vertex once (NP-Complete).',
  },

  // Topic 6.2: Branch and Bound (Assignment Problem)
  {
    id: 'daa-q156',
    number: 156,
    unitId: 'daa-unit-6',
    topicCode: '6.2',
    topicTitle: 'Branch and Bound (Assignment Problem)',
    prompt: 'What is the key algorithmic difference between Backtracking and Branch and Bound?',
    options: [
      'Branch and Bound uses objective bounds to prune suboptimal branches',
      'Backtracking solves optimization problems; Branch and Bound only solves SAT',
      'Branch and Bound never explores exponential state spaces',
      'Backtracking uses BFS; Branch and Bound strictly uses DFS',
    ],
    correctIndex: 0,
    explanation:
      'While Backtracking solves feasibility/enumeration via constraint checks, Branch and Bound solves optimization problems by computing lower/upper bounds on the best possible completion.',
  },
  {
    id: 'daa-q157',
    number: 157,
    unitId: 'daa-unit-6',
    topicCode: '6.2',
    topicTitle: 'Branch and Bound (Assignment Problem)',
    prompt:
      'In Least-Cost (LC) Branch and Bound for a minimization problem, how is a node pruned against the current best feasible solution `bestCost`?',
    options: [
      'Prune if node.lowerBound < bestCost',
      'Prune if node.lowerBound >= bestCost',
      'Prune if node.depth > n / 2',
      'Prune if node.upperBound == 0',
    ],
    correctIndex: 1,
    explanation:
      'If the optimistic lower bound of a partial solution is already ≥ bestCost, no completion in that subtree can improve upon bestCost.',
  },
  {
    id: 'daa-q158',
    number: 158,
    unitId: 'daa-unit-6',
    topicCode: '6.2',
    topicTitle: 'Branch and Bound (Assignment Problem)',
    prompt:
      'In the Assignment Problem (assigning n workers to n jobs at minimum total cost), how is a simple lower bound computed for a partial assignment?',
    options: [
      'Take the maximum entry in each unassigned column',
      'Sum assigned costs plus minimum cost in each unassigned row',
      'Multiply average matrix entry by remaining unassigned workers',
      'Compute the determinant of the remaining cost submatrix',
    ],
    correctIndex: 1,
    explanation:
      'Every unassigned worker must be given at least one job, so summing the smallest available entry in each unassigned row yields an admissible lower bound.',
  },
  {
    id: 'daa-q159',
    number: 159,
    unitId: 'daa-unit-6',
    topicCode: '6.2',
    topicTitle: 'Branch and Bound (Assignment Problem)',
    prompt:
      'Which search strategy in Branch and Bound expands the live node with the most promising bound first using a priority queue?',
    options: [
      'FIFO Branch and Bound',
      'LIFO Branch and Bound',
      'Least-Cost (Best-First) Branch and Bound',
      'Iterative Deepening Branch and Bound',
    ],
    correctIndex: 2,
    explanation:
      'Best-First (LC) search prioritizes the live node with the lowest lower bound, reaching optimal solutions quickly to tighten pruning.',
  },
  {
    id: 'daa-q160',
    number: 160,
    unitId: 'daa-unit-6',
    topicCode: '6.2',
    topicTitle: 'Branch and Bound (Assignment Problem)',
    prompt:
      'What is the size of the complete state-space permutation tree (before pruning) for assigning n jobs to n people?',
    options: ['n(n - 1) / 2 leaves', 'n^n leaves', '2^n leaves', 'n! leaves'],
    correctIndex: 3,
    explanation:
      'Assigning distinct jobs to n workers corresponds to permutations of {1..n}, yielding n! leaf nodes.',
  },

  // Topic 6.3: Branch and Bound (0/1 Knapsack & Traveling Salesman Problem)
  {
    id: 'daa-q161',
    number: 161,
    unitId: 'daa-unit-6',
    topicCode: '6.3',
    topicTitle: 'Branch and Bound (0/1 Knapsack & Traveling Salesman Problem)',
    prompt:
      'In Branch and Bound for the 0/1 Knapsack maximization problem, how is the optimistic upper bound at a state-space node computed?',
    options: [
      'By taking the minimum value-to-weight ratio among unused items',
      'By setting upper bound equal to current profit plus max item value',
      'By summing all remaining item values regardless of capacity',
      'By solving the Fractional Knapsack relaxation on remaining items',
    ],
    correctIndex: 3,
    explanation:
      'Relaxing the integrality constraint allows taking a fraction of the next highest-ratio item, providing a tight, valid upper bound in O(n) time.',
  },
  {
    id: 'daa-q162',
    number: 162,
    unitId: 'daa-unit-6',
    topicCode: '6.3',
    topicTitle: 'Branch and Bound (0/1 Knapsack & Traveling Salesman Problem)',
    prompt:
      'In Branch and Bound for the Traveling Salesman Problem (TSP), how does the Reduced Cost Matrix method establish a valid lower bound?',
    options: [
      'Subtract row and column minima; sum of reductions is the lower bound',
      'Divide total matrix sum by the number of cities n',
      'Compute a Minimum Spanning Tree and double its total weight',
      'Average the two longest edges incident to every city',
    ],
    correctIndex: 0,
    explanation:
      'Every tour uses exactly one outgoing and one incoming edge per city, so subtracting row/column minima shifts every tour cost by the exact reduction sum.',
  },
  {
    id: 'daa-q163',
    number: 163,
    unitId: 'daa-unit-6',
    topicCode: '6.3',
    topicTitle: 'Branch and Bound (0/1 Knapsack & Traveling Salesman Problem)',
    prompt:
      'When branching from city i to city j in Reduced Cost Matrix TSP Branch and Bound, which matrix entries are set to ∞?',
    options: [
      'Only diagonal entries M[k][k] for unvisited cities',
      'All entries smaller than the current path cost',
      'Row j and Column i exclusively',
      'Row i, Column j, and entry M[j][start_city] (to prevent subtours)',
    ],
    correctIndex: 3,
    explanation:
      'Once edge (i, j) is chosen, city i cannot leave again (row i = ∞), city j cannot be entered again (col j = ∞), and premature return to start is blocked.',
  },
  {
    id: 'daa-q164',
    number: 164,
    unitId: 'daa-unit-6',
    topicCode: '6.3',
    topicTitle: 'Branch and Bound (0/1 Knapsack & Traveling Salesman Problem)',
    prompt:
      'What is another classical lower bound for Symmetric Metric TSP in Branch and Bound, obtained by summing the two cheapest edges incident to each vertex and dividing by 2?',
    options: [
      'Hamiltonian path greedy upper bound',
      'Floyd-Warshall diameter bound',
      'Two-incident-edges (degree-2 relaxation) lower bound',
      'Christofides bound',
    ],
    correctIndex: 2,
    explanation:
      'Every tour visits each vertex with degree 2, so half the sum of the two smallest incident edge weights at every vertex cannot exceed the optimal tour cost.',
  },
  {
    id: 'daa-q165',
    number: 165,
    unitId: 'daa-unit-6',
    topicCode: '6.3',
    topicTitle: 'Branch and Bound (0/1 Knapsack & Traveling Salesman Problem)',
    prompt:
      'In 0/1 Knapsack Branch and Bound, why are items pre-sorted in decreasing order of value-to-weight ratio `v_i / w_i`?',
    options: [
      'To guarantee the state-space tree has polynomial depth O(log n)',
      'To compute fractional upper bounds in O(1) or linear scan and find good solutions fast',
      'Because Branch and Bound cannot branch on unsorted weight arrays',
      'To prevent negative slack variables in the LP relaxation',
    ],
    correctIndex: 1,
    explanation:
      'Pre-sorting by v_i / w_i allows greedy fractional filling from the current index forward to compute tight upper bounds immediately.',
  },

  // Topic 6.4: Approximation Algorithms (Vertex-Cover, Set-Covering & Bin Packing)
  {
    id: 'daa-q166',
    number: 166,
    unitId: 'daa-unit-6',
    topicCode: '6.4',
    topicTitle: 'Approximation Algorithms (Vertex-Cover, Set-Covering & Bin Packing)',
    prompt:
      'What is the approximation ratio of the standard polynomial-time Vertex Cover algorithm that repeatedly picks an uncovered edge (u, v) and adds BOTH u and v to the cover?',
    options: [
      '1.5-approximation',
      '2-approximation',
      'ln(n)-approximation',
      'O(√n)-approximation',
    ],
    correctIndex: 1,
    explanation:
      'The chosen edges form a matching M; any optimal cover must include at least one endpoint per edge in M (|OPT| ≥ |M|), while the algorithm picks 2|M| vertices.',
  },
  {
    id: 'daa-q167',
    number: 167,
    unitId: 'daa-unit-6',
    topicCode: '6.4',
    topicTitle: 'Approximation Algorithms (Vertex-Cover, Set-Covering & Bin Packing)',
    prompt:
      'Why does simply picking the vertex of highest remaining degree greedily NOT yield a constant-factor approximation for Minimum Vertex Cover?',
    options: [
      'It fails to cover isolated vertices with degree zero',
      'Constructed bipartite graphs force it to pick Θ(log n) · OPT vertices',
      'It takes exponential time to update vertex degrees',
      'Highest-degree selection only works on planar graphs',
    ],
    correctIndex: 1,
    explanation:
      'On adversarial bipartite instances, greedy degree selection achieves only an O(log n) approximation ratio rather than 2.',
  },
  {
    id: 'daa-q168',
    number: 168,
    unitId: 'daa-unit-6',
    topicCode: '6.4',
    topicTitle: 'Approximation Algorithms (Vertex-Cover, Set-Covering & Bin Packing)',
    prompt:
      'What is the approximation ratio of the greedy algorithm for the Set-Covering problem over a universe X of size n (picking the set covering the most uncovered elements)?',
    options: ['n / 2', '2', 'H(n) ≈ ln n + 1', '1 + ε'],
    correctIndex: 2,
    explanation:
      'Greedy Set Cover achieves an approximation ratio bounded by the n-th harmonic number H(n) ≤ ln n + 1, which is essentially best possible unless P = NP.',
  },
  {
    id: 'daa-q169',
    number: 169,
    unitId: 'daa-unit-6',
    topicCode: '6.4',
    topicTitle: 'Approximation Algorithms (Vertex-Cover, Set-Covering & Bin Packing)',
    prompt:
      'In the 1D Bin Packing problem, what is the asymptotic approximation ratio of First-Fit Decreasing (FFD) compared to First-Fit (FF)?',
    options: [
      'FFD: (11/9)OPT + 6/9; FF: (17/10)OPT + 2',
      'FFD: 2·OPT; FF: 3·OPT',
      'Both FFD and FF achieve exact OPT on all inputs',
      'FFD: (3/2)OPT; FF: 2·OPT',
    ],
    correctIndex: 0,
    explanation:
      "Sorting items in decreasing order first improves First-Fit's asymptotic ratio from 1.7 (17/10) down to 11/9 ≈ 1.222.",
  },
  {
    id: 'daa-q170',
    number: 170,
    unitId: 'daa-unit-6',
    topicCode: '6.4',
    topicTitle: 'Approximation Algorithms (Vertex-Cover, Set-Covering & Bin Packing)',
    prompt:
      'For Metric Traveling Salesman Problem (satisfying the triangle inequality), what approximation ratio does the MST-preorder-walk algorithm guarantee?',
    options: [
      '1.5-approximation',
      'log₂ n-approximation',
      '3-approximation',
      '2-approximation',
    ],
    correctIndex: 3,
    explanation:
      'Duplicating MST edges gives an Euler tour of cost 2·Cost(MST) ≤ 2·OPT, and shortcutting repeated vertices never increases cost by the triangle inequality.',
  },

  // Topic 6.5: Complexity Classes — P, NP, NP-Hard & NP-Complete
  {
    id: 'daa-q171',
    number: 171,
    unitId: 'daa-unit-6',
    topicCode: '6.5',
    topicTitle: 'Complexity Classes — P, NP, NP-Hard & NP-Complete',
    prompt: 'How is the complexity class NP formally defined?',
    options: [
      'Problems strictly harder than all problems in class P',
      "Decision problems whose 'YES' answers have polynomial-time verifiers",
      'Optimization problems solvable by non-deterministic exponential space',
      'Decision problems that cannot be solved in polynomial time',
    ],
    correctIndex: 1,
    explanation:
      'NP (Nondeterministic Polynomial time) consists of decision problems for which a candidate certificate for a YES instance can be verified deterministically in polynomial time.',
  },
  {
    id: 'daa-q172',
    number: 172,
    unitId: 'daa-unit-6',
    topicCode: '6.5',
    topicTitle: 'Complexity Classes — P, NP, NP-Hard & NP-Complete',
    prompt: 'What two conditions must a decision problem L satisfy to be classified as NP-Complete?',
    options: [
      'L ∈ P and every problem in NP reduces to L',
      'L ∉ P and L requires exponential space on a Turing machine',
      'L is reducible to 3-SAT and solvable by dynamic programming',
      'L ∈ NP and every problem in NP polynomial-time reduces to L',
    ],
    correctIndex: 3,
    explanation:
      'NP-Complete problems sit at the intersection of NP (verifiable in poly-time) and NP-Hard (at least as hard as every problem in NP).',
  },
  {
    id: 'daa-q173',
    number: 173,
    unitId: 'daa-unit-6',
    topicCode: '6.5',
    topicTitle: 'Complexity Classes — P, NP, NP-Hard & NP-Complete',
    prompt:
      'To prove a new decision problem Y is NP-Complete using a known NP-Complete problem X, which direction of polynomial-time reduction is required?',
    options: [
      'Reduce X to Y (X ≤_p Y), and show Y ∈ NP',
      'Reduce Y to X (Y ≤_p X)',
      'Prove no algorithm can solve Y in O(n³) time',
      'Reduce both X and Y to a problem in class P',
    ],
    correctIndex: 0,
    explanation:
      'Showing X ≤_p Y proves that a poly-time solver for Y would solve X in poly-time, establishing Y is at least as hard as X (NP-Hard).',
  },
  {
    id: 'daa-q174',
    number: 174,
    unitId: 'daa-unit-6',
    topicCode: '6.5',
    topicTitle: 'Complexity Classes — P, NP, NP-Hard & NP-Complete',
    prompt:
      'Which of the following is an example of a problem that is NP-Hard, yet NOT in NP (hence not NP-Complete)?',
    options: [
      'Vertex Cover decision problem',
      'Hamiltonian Cycle in undirected graphs',
      '3-SAT (Boolean Satisfiability with 3 literals per clause)',
      'The Halting Problem (undecidable)',
    ],
    correctIndex: 3,
    explanation:
      'The Halting Problem is undecidable, so its solutions cannot even be verified in polynomial time (not in NP), though every NP problem reduces to it.',
  },
  {
    id: 'daa-q175',
    number: 175,
    unitId: 'daa-unit-6',
    topicCode: '6.5',
    topicTitle: 'Complexity Classes — P, NP, NP-Hard & NP-Complete',
    prompt: 'What was the historical significance of the Cook-Levin Theorem (1971)?',
    options: [
      'It proved SAT is the first NP-Complete problem',
      'It proved that P ≠ NP using diagonalization',
      'It showed 2-SAT has no polynomial-time algorithm',
      "It established that Prim's and Kruskal's run in linear time",
    ],
    correctIndex: 0,
    explanation:
      'Cook and Levin proved directly from Turing machine computations that every problem in NP reduces in polynomial time to Boolean Satisfiability (SAT).',
  },

  // Topic 6.6: Integrated Complexity & Algorithm Selection Synthesis
  {
    id: 'daa-q176',
    number: 176,
    unitId: 'daa-unit-6',
    topicCode: '6.6',
    topicTitle: 'Integrated Complexity & Algorithm Selection Synthesis',
    prompt: 'Why is 2-SAT solvable in linear O(V + E) time while 3-SAT is NP-Complete?',
    options: [
      '2-SAT instances always have unique satisfying truth assignments',
      '3-SAT requires floating-point linear programming relaxations',
      '2-SAT clauses have at most two variables, allowing implication-graph SCC analysis',
      '3-SAT formulas cannot be converted into conjunctive normal form',
    ],
    correctIndex: 2,
    explanation:
      'Each 2-SAT clause (a ∨ b) translates into two directed implications (¬a → b and ¬b → a), solvable via Strongly Connected Components in O(V + E).',
  },
  {
    id: 'daa-q177',
    number: 177,
    unitId: 'daa-unit-6',
    topicCode: '6.6',
    topicTitle: 'Integrated Complexity & Algorithm Selection Synthesis',
    prompt:
      'If a polynomial-time algorithm were discovered for ANY single NP-Complete problem, what would immediately follow?',
    options: [
      'P = NP, meaning every problem in NP has a polynomial-time algorithm',
      'Exponential-time lower bounds for sorting would collapse to O(1)',
      'All NP-Hard undecidable problems would become decidable',
      'Only graph-based NP-Complete problems would become tractable',
    ],
    correctIndex: 0,
    explanation:
      'Because every problem in NP reduces in polynomial time to any NP-Complete problem, solving one in polynomial time solves all of NP in polynomial time.',
  },
  {
    id: 'daa-q178',
    number: 178,
    unitId: 'daa-unit-6',
    topicCode: '6.6',
    topicTitle: 'Integrated Complexity & Algorithm Selection Synthesis',
    prompt:
      'Which algorithmic paradigm is most suitable for finding an exact optimal solution to the Traveling Salesman Problem on n = 18 cities?',
    options: [
      'Held-Karp Dynamic Programming over subsets in O(n² · 2^n)',
      "Kruskal's Minimum Spanning Tree algorithm",
      'Greedy nearest-neighbor heuristic',
      "Dijkstra's Single-Source Shortest Path algorithm",
    ],
    correctIndex: 0,
    explanation:
      'For n = 18, Held-Karp bitmask DP runs in ~18² × 2^18 ≈ 8.5 × 10^7 operations, finding the exact optimum easily where n! ≈ 6.4 × 10^15 would time out.',
  },
  {
    id: 'daa-q179',
    number: 179,
    unitId: 'daa-unit-6',
    topicCode: '6.6',
    topicTitle: 'Integrated Complexity & Algorithm Selection Synthesis',
    prompt:
      "Compare the worst-case time complexity of Dijkstra's algorithm (binary heap), Bellman-Ford, and Floyd-Warshall on a graph with |V| vertices and |E| = Θ(|V|²) edges:",
    options: [
      'Dijkstra: O(|V| log |V|), Bellman-Ford: O(|V|²), Floyd-Warshall: O(|V|²)',
      'Dijkstra: O(|V|² log |V|), Bellman-Ford: O(|V|³), Floyd-Warshall: O(|V|³)',
      'Dijkstra: O(|V|²), Bellman-Ford: O(|V|² log |V|), Floyd-Warshall: O(|V|³)',
      'Dijkstra: O(|V|³), Bellman-Ford: O(|V|²), Floyd-Warshall: O(|V|² log |V|)',
    ],
    correctIndex: 1,
    explanation:
      'With |E| = Θ(|V|²), binary-heap Dijkstra takes O(|V|² log |V|), Bellman-Ford takes O(|V||E|) = O(|V|³), and Floyd-Warshall takes Θ(|V|³).',
    relatedTopicId: 'floyd-warshall-algorithm',
  },
  {
    id: 'daa-q180',
    number: 180,
    unitId: 'daa-unit-6',
    topicCode: '6.6',
    topicTitle: 'Integrated Complexity & Algorithm Selection Synthesis',
    prompt: 'Which of the following decision problems belongs to class P?',
    options: [
      'Finding a clique of size k in a general graph',
      'Determining whether an undirected graph is 3-colorable',
      'Determining whether an undirected graph is 2-colorable (bipartite)',
      'Determining whether a subset of integers sums to target T',
    ],
    correctIndex: 2,
    explanation:
      '2-colorability (bipartiteness) is tested in O(|V| + |E|) time using BFS or DFS, whereas 3-coloring, k-Clique, and Subset-Sum are NP-Complete.',
    relatedTopicId: 'graph-bfs',
  },
];
