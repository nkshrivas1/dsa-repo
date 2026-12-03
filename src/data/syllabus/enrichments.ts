import { TopicDryRun, TopicLearningContent } from '../../types/syllabus';

export interface TopicEnrichment {
  whereUsed: string[];
  detailedExplanation: string[];
  pseudocode: string;
  edgeCases: string[];
  dryRun: TopicDryRun;
  applications: string[];
  sortingMeta?: TopicLearningContent['sortingMeta'];
}

export const TOPIC_ENRICHMENTS: Record<string, TopicEnrichment> = {
  'basic-concepts-notations': {
    whereUsed: [
      'Designing APIs and choosing Abstract Data Types before writing concrete classes',
      'Comparing candidate algorithms during technical interviews and system design',
    ],
    detailedExplanation: [
      'Data is raw facts (e.g., 42, "Nikhil"). When organized with rules and relationships, it becomes Information.',
      'An Abstract Data Type (ADT) specifies the logical operations (like Push/Pop or Enqueue/Dequeue) independently from how memory is laid out.',
      'An Algorithm is a finite, unambiguous, step-by-step procedure that transforms valid inputs into outputs.',
    ],
    pseudocode: `ALGORITHM SumFirstN(n)
  INPUT: positive integer n
  OUTPUT: sum 1 + 2 + ... + n
  total <- 0
  FOR i <- 1 TO n DO
    total <- total + i
  RETURN total`,
    edgeCases: [
      'n = 0 should cleanly return 0 without entering the loop.',
      'Large n can overflow 32-bit int in n*(n+1)/2; use 64-bit long long.',
    ],
    dryRun: {
      sampleInput: 'n = 4',
      steps: [
        { step: 'Init', variables: 'n=4, total=0', state: 'total = 0', note: 'Initialize accumulator' },
        { step: 'i = 1', variables: 'i=1, total=1', state: '0 + 1 = 1', note: 'First iteration' },
        { step: 'i = 2', variables: 'i=2, total=3', state: '1 + 2 = 3', note: 'Second iteration' },
        { step: 'i = 3', variables: 'i=3, total=6', state: '3 + 3 = 6', note: 'Third iteration' },
        { step: 'i = 4', variables: 'i=4, total=10', state: '6 + 4 = 10', note: 'Loop finishes' },
      ],
      finalOutput: '10',
    },
    applications: ['Algorithm benchmarking', 'Database query planning', 'Software architecture (ADT separation)'],
  },

  'complexity-analysis': {
    whereUsed: [
      'Estimating server latency before deploying code to millions of users',
      'Deciding whether to cache/memoize results in RAM vs recompute on CPU',
    ],
    detailedExplanation: [
      'Time Complexity counts elementary operations as input size n grows, rather than wall-clock seconds which vary by CPU.',
      'Space Complexity = Input Space + Auxiliary Space (extra memory allocated by the algorithm, including recursion stack frames).',
      'A Time-Space Trade-off invests extra memory (like a hash set or DP table) to eliminate repeated nested work.',
    ],
    pseudocode: `ALGORITHM HasDuplicateFast(arr, maxVal)
  CREATE boolean array seen[0..maxVal] filled with FALSE
  FOR each x IN arr DO
    IF seen[x] == TRUE THEN RETURN TRUE
    seen[x] <- TRUE
  RETURN FALSE`,
    edgeCases: [
      'Empty array returns false immediately.',
      'Values larger than maxVal cause out-of-bounds access unless using a hash set.',
    ],
    dryRun: {
      sampleInput: 'arr = [3, 1, 4, 3]',
      steps: [
        { step: 'x = 3', variables: 'seen[3]=false -> true', state: '{3}', note: 'Mark 3 seen' },
        { step: 'x = 1', variables: 'seen[1]=false -> true', state: '{1, 3}', note: 'Mark 1 seen' },
        { step: 'x = 4', variables: 'seen[4]=false -> true', state: '{1, 3, 4}', note: 'Mark 4 seen' },
        { step: 'x = 3', variables: 'seen[3]==true', state: 'Duplicate!', note: 'Return TRUE immediately' },
      ],
      finalOutput: 'true (Duplicate found in 4 checks vs 6+ pair checks)',
    },
    applications: ['CPU/RAM caching (Redis)', 'Dynamic programming memoization', 'Lookup tables in graphics/networking'],
  },

  'asymptotic-notations': {
    whereUsed: [
      'Writing formal algorithm proofs in CS exams and interviews',
      'Comparing scalability across O(1), O(log n), O(n), O(n log n), O(n²), and O(2ⁿ)',
    ],
    detailedExplanation: [
      'Big O: f(n) = O(g(n)) iff 0 <= f(n) <= c·g(n) for all n >= n0 (Upper Bound / ≤).',
      'Omega (Ω): f(n) = Ω(g(n)) iff 0 <= c·g(n) <= f(n) for all n >= n0 (Lower Bound / ≥).',
      'Theta (Θ): f(n) = Θ(g(n)) iff c1·g(n) <= f(n) <= c2·g(n) for all n >= n0 (Tight Bound / =).',
    ],
    pseudocode: `ALGORITHM CountPairs(n)
  count <- 0
  FOR i <- 0 TO n - 1 DO
    FOR j <- i + 1 TO n - 1 DO
      count <- count + 1
  RETURN count  // Exactly n*(n-1)/2 = Theta(n^2)`,
    edgeCases: [
      'n <= 1 yields 0 pairs; nested loops do not execute the inner body.',
    ],
    dryRun: {
      sampleInput: 'n = 4',
      steps: [
        { step: 'i = 0', variables: 'j = 1, 2, 3', state: 'count = 3', note: '3 pairs with i=0' },
        { step: 'i = 1', variables: 'j = 2, 3', state: 'count = 5', note: '2 pairs with i=1' },
        { step: 'i = 2', variables: 'j = 3', state: 'count = 6', note: '1 pair with i=2' },
        { step: 'i = 3', variables: 'j empty', state: 'count = 6', note: '4*3/2 = 6 total pairs' },
      ],
      finalOutput: '6 pairs (Θ(n²))',
    },
    applications: ['Algorithm classification', 'SLA latency bounds', 'Compiler complexity heuristics'],
  },

  'linear-arrays-memory': {
    whereUsed: [
      'Image pixel buffers, audio sample buffers, and dynamic C++ std::vector storage',
      'Cache-friendly numerical matrices and lookup tables',
    ],
    detailedExplanation: [
      'Every element in a linear array has identical byte width W (e.g., 4 bytes for 32-bit int).',
      'Because memory addresses are contiguous, the CPU computes Address(A[i]) = BaseAddress + (i - LowerBound) × W in a single hardware multiply-add.',
    ],
    pseudocode: `FORMULA AddressOf(Base, index, Width)
  RETURN Base + (index * Width)`,
    edgeCases: [
      'Out-of-bounds index (i < 0 or i >= n) causes undefined behavior in C++.',
    ],
    dryRun: {
      sampleInput: 'Base = 0x1000, W = 4, arr = [14, 27, 35]',
      steps: [
        { step: 'i = 0', variables: 'offset = 0*4 = 0', state: '0x1000 -> 14', note: 'Base address' },
        { step: 'i = 1', variables: 'offset = 1*4 = 4', state: '0x1004 -> 27', note: '+4 bytes' },
        { step: 'i = 2', variables: 'offset = 2*4 = 8', state: '0x1008 -> 35', note: '+8 bytes' },
      ],
      finalOutput: 'Address(arr[2]) = 0x1008',
    },
    applications: ['CPU L1/L2 cache optimization', 'Buffers & tensors', 'Lookup tables'],
  },

  'array-insertion': {
    whereUsed: ['Maintaining sorted arrays, leaderboards, and dynamic lists at small indices'],
    detailedExplanation: [
      'Inserting at index pos requires opening a free slot without losing existing elements.',
      'We iterate backward from i = n - 1 down to pos, shifting arr[i + 1] = arr[i], then write arr[pos] = val.',
    ],
    pseudocode: `ALGORITHM InsertAt(arr, n, cap, pos, val)
  IF n >= cap OR pos < 0 OR pos > n THEN RETURN FALSE
  FOR i <- n - 1 DOWNTO pos DO
    arr[i + 1] <- arr[i]
  arr[pos] <- val
  n <- n + 1
  RETURN TRUE`,
    edgeCases: [
      'Overflow when n == capacity.',
      'Inserting at pos == n requires 0 shifts (O(1)).',
    ],
    dryRun: {
      sampleInput: 'arr = [10, 20, 30, 40], pos = 2, val = 99',
      steps: [
        { step: 'Check', variables: 'n=4, cap=10, pos=2', state: '[10, 20, 30, 40]', note: 'Space available' },
        { step: 'i = 3', variables: 'arr[4] = arr[3]', state: '[10, 20, 30, _, 40]', note: 'Shift 40 right' },
        { step: 'i = 2', variables: 'arr[3] = arr[2]', state: '[10, 20, _, 30, 40]', note: 'Shift 30 right' },
        { step: 'Place', variables: 'arr[2] = 99, n = 5', state: '[10, 20, 99, 30, 40]', note: 'Inserted!' },
      ],
      finalOutput: '[10, 20, 99, 30, 40]',
    },
    applications: ['Ordered array maintenance', 'Small sorted buffers'],
  },

  'array-deletion': {
    whereUsed: ['Removing elements from contiguous buffers while preserving sequence order'],
    detailedExplanation: [
      'Deleting at index pos removes arr[pos] and shifts elements from pos+1..n-1 one step left so no hole remains.',
    ],
    pseudocode: `ALGORITHM DeleteAt(arr, n, pos)
  IF n <= 0 OR pos < 0 OR pos >= n THEN RETURN FALSE
  FOR i <- pos TO n - 2 DO
    arr[i] <- arr[i + 1]
  n <- n - 1
  RETURN TRUE`,
    edgeCases: [
      'Underflow when n == 0.',
      'Deleting last index pos == n - 1 requires 0 shifts.',
    ],
    dryRun: {
      sampleInput: 'arr = [10, 20, 30, 40], pos = 1',
      steps: [
        { step: 'i = 1', variables: 'arr[1] = arr[2]', state: '[10, 30, 30, 40]', note: 'Overwrite 20 with 30' },
        { step: 'i = 2', variables: 'arr[2] = arr[3]', state: '[10, 30, 40, 40]', note: 'Shift 40 left' },
        { step: 'Resize', variables: 'n = 3', state: '[10, 30, 40]', note: 'Logical end shrunk' },
      ],
      finalOutput: '[10, 30, 40]',
    },
    applications: ['Playlist removal', 'Buffer compaction'],
  },

  'bubble-sort': {
    whereUsed: ['Teaching sorting invariants and detecting nearly-sorted sequences in O(n)'],
    detailedExplanation: [
      'Bubble Sort compares adjacent pairs (j, j+1). Whenever arr[j] > arr[j+1], it swaps them so the largest element in the unsorted prefix bubbles to index n-1-i.',
      'Adding a boolean `swapped` flag lets Bubble Sort terminate early in O(n) if a full pass makes zero swaps.',
    ],
    pseudocode: `ALGORITHM BubbleSort(arr, n)
  FOR i <- 0 TO n - 2 DO
    swapped <- FALSE
    FOR j <- 0 TO n - i - 2 DO
      IF arr[j] > arr[j + 1] THEN
        SWAP(arr[j], arr[j + 1])
        swapped <- TRUE
    IF NOT swapped THEN BREAK`,
    edgeCases: ['Empty or 1-element array finishes immediately.', 'Already sorted array exits after 1 pass.'],
    dryRun: {
      sampleInput: 'arr = [38, 12, 45, 7]',
      steps: [
        { step: 'Pass 1 (j=0)', variables: '38 > 12 -> swap', state: '[12, 38, 45, 7]', note: 'Swap 38 & 12' },
        { step: 'Pass 1 (j=1)', variables: '38 < 45 -> keep', state: '[12, 38, 45, 7]', note: 'No swap' },
        { step: 'Pass 1 (j=2)', variables: '45 > 7 -> swap', state: '[12, 38, 7 | 45]', note: '45 settled' },
        { step: 'Pass 2..3', variables: 'bubble 38, then 12', state: '[7, 12, 38, 45]', note: 'All sorted' },
      ],
      finalOutput: '[7, 12, 38, 45]',
    },
    applications: ['Small nearly-sorted datasets', 'Embedded educational checks'],
    sortingMeta: {
      stability: 'Stable (preserves relative order of equal keys)',
      inPlace: 'Yes — O(1) auxiliary space',
      comparisons: 'n(n-1)/2 worst, n-1 best (optimized)',
      swaps: 'Up to n(n-1)/2 worst, 0 best',
      comparisonNote: 'Slower than Insertion Sort in practice due to 3x writes per swap instead of single shifts.',
    },
  },

  'insertion-sort': {
    whereUsed: ['Hybrid sorts (TimSort, IntroSort) for small subarrays <= 16-32 elements', 'Online sorting of streaming numbers'],
    detailedExplanation: [
      'Insertion Sort keeps a sorted prefix [0..i-1]. For each new key arr[i], it slides larger items one slot right until finding the exact sorted insertion index.',
    ],
    pseudocode: `ALGORITHM InsertionSort(arr, n)
  FOR i <- 1 TO n - 1 DO
    key <- arr[i]
    j <- i - 1
    WHILE j >= 0 AND arr[j] > key DO
      arr[j + 1] <- arr[j]
      j <- j - 1
    arr[j + 1] <- key`,
    edgeCases: ['Already sorted array runs inner while 0 times -> O(n).'],
    dryRun: {
      sampleInput: 'arr = [29, 10, 14, 13]',
      steps: [
        { step: 'i = 1', variables: 'key = 10, shift 29', state: '[10, 29 | 14, 13]', note: '10 placed before 29' },
        { step: 'i = 2', variables: 'key = 14, shift 29', state: '[10, 14, 29 | 13]', note: '14 placed between 10 and 29' },
        { step: 'i = 3', variables: 'key = 13, shift 29, 14', state: '[10, 13, 14, 29]', note: '13 placed after 10' },
      ],
      finalOutput: '[10, 13, 14, 29]',
    },
    applications: ['Hybrid sorting base case', 'Streaming/nearly-sorted lists'],
    sortingMeta: {
      stability: 'Stable (uses strict > comparison)',
      inPlace: 'Yes — O(1) auxiliary space',
      comparisons: 'n-1 best, ~n²/4 avg, n(n-1)/2 worst',
      swaps: 'Shifts instead of full 3-write swaps',
      comparisonNote: 'Fastest O(n²) sort on small or nearly-sorted arrays.',
    },
  },

  'selection-sort': {
    whereUsed: ['Systems with expensive flash/EEPROM memory writes where swap count must be minimized'],
    detailedExplanation: [
      'Each pass scans the unsorted suffix [i..n-1] to find the minimum index minIdx, then performs at most ONE swap between arr[i] and arr[minIdx].',
    ],
    pseudocode: `ALGORITHM SelectionSort(arr, n)
  FOR i <- 0 TO n - 2 DO
    minIdx <- i
    FOR j <- i + 1 TO n - 1 DO
      IF arr[j] < arr[minIdx] THEN minIdx <- j
    IF minIdx != i THEN SWAP(arr[i], arr[minIdx])`,
    edgeCases: ['Best case is still O(n²) comparisons because scanning for minIdx never short-circuits.'],
    dryRun: {
      sampleInput: 'arr = [64, 25, 12, 11]',
      steps: [
        { step: 'Pass 0', variables: 'minIdx=3 (11)', state: '[11 | 25, 12, 64]', note: 'Swap 64 & 11' },
        { step: 'Pass 1', variables: 'minIdx=2 (12)', state: '[11, 12 | 25, 64]', note: 'Swap 25 & 12' },
        { step: 'Pass 2', variables: 'minIdx=2 (25)', state: '[11, 12, 25, 64]', note: 'No swap needed' },
      ],
      finalOutput: '[11, 12, 25, 64]',
    },
    applications: ['Flash memory / write-constrained hardware', 'Minimal-swap sorting'],
    sortingMeta: {
      stability: 'Not stable (long swaps can jump equal elements)',
      inPlace: 'Yes — O(1) auxiliary space',
      comparisons: 'Always n(n-1)/2 in best, avg, and worst cases',
      swaps: 'At most n - 1 swaps total',
      comparisonNote: 'Makes fewer writes than Bubble or Insertion Sort, but is not adaptive.',
    },
  },

  'binary-search': {
    whereUsed: ['Dictionary & database B-Tree lookups', 'Git bisect bug hunting', 'Search space optimization'],
    detailedExplanation: [
      'Binary Search maintains a closed search interval [low..high] on a sorted array.',
      'Probing mid = low + (high - low)/2 eliminates half the remaining candidates on every mismatch, yielding O(log₂ n) worst-case steps.',
    ],
    pseudocode: `ALGORITHM BinarySearch(arr, n, target)
  low <- 0, high <- n - 1
  WHILE low <= high DO
    mid <- low + (high - low) / 2
    IF arr[mid] == target THEN RETURN mid
    IF arr[mid] < target THEN low <- mid + 1
    ELSE high <- mid - 1
  RETURN -1`,
    edgeCases: [
      'Unsorted input invalidates half-elimination logic.',
      'Single element [x] must use low <= high (not low < high).',
    ],
    dryRun: {
      sampleInput: 'arr = [5, 12, 19, 27, 34, 48], target = 34',
      steps: [
        { step: 'Iter 1', variables: 'low=0, high=5, mid=2', state: 'arr[2]=19 < 34', note: 'Discard left -> low=3' },
        { step: 'Iter 2', variables: 'low=3, high=5, mid=4', state: 'arr[4]=34 == 34', note: 'Match found!' },
      ],
      finalOutput: 'Index 4 (in 2 comparisons vs 5 for Linear Search)',
    },
    applications: ['Database indexes', 'Lower/Upper bound queries', 'Parametric search'],
  },

  'singly-linked-list-insertion': {
    whereUsed: ['Dynamic queues, adjacency lists, hash-table chaining, and LRU caches'],
    detailedExplanation: [
      'Inserting at the head creates a new node, points newNode->next = head, and updates head = newNode in O(1).',
      'Inserting at position pos > 0 walks prev to pos-1, links newNode->next = prev->next FIRST, then prev->next = newNode.',
    ],
    pseudocode: `ALGORITHM InsertAtPos(head, pos, val)
  newNode <- ALLOC Node(val)
  IF pos == 0 OR head == NULL THEN
    newNode.next <- head
    head <- newNode
    RETURN
  prev <- head
  FOR i <- 0 TO pos - 2 DO
    IF prev.next != NULL THEN prev <- prev.next
  newNode.next <- prev.next
  prev.next <- newNode`,
    edgeCases: ['Empty list (head == NULL) should attach as new head.', 'pos exceeding list length appends at tail.'],
    dryRun: {
      sampleInput: '10 -> 30 -> NULL, insert 20 at pos=1',
      steps: [
        { step: 'Alloc', variables: 'newNode=20', state: '10 -> 30', note: 'Allocate node 20' },
        { step: 'Link out', variables: 'newNode.next = 30', state: '20 -> 30', note: 'Preserve tail chain' },
        { step: 'Link in', variables: 'prev(10).next = 20', state: '10 -> 20 -> 30', note: 'Chain updated' },
      ],
      finalOutput: '10 -> 20 -> 30 -> NULL',
    },
    applications: ['Dynamic memory pools', 'Adjacency lists', 'Polynomial representation'],
  },

  'bst-deletion': {
    whereUsed: ['Dynamic ordered sets/maps (std::set, std::map) and database index updates'],
    detailedExplanation: [
      'Case 1 (0 children): Simply delete the leaf node and return nullptr.',
      'Case 2 (1 child): Return the single non-null child to bypass the deleted node.',
      'Case 3 (2 children): Find the In-order Successor (minimum node in right subtree), copy its value, and recursively delete that successor from the right subtree.',
    ],
    pseudocode: `ALGORITHM DeleteBST(root, key)
  IF root == NULL THEN RETURN NULL
  IF key < root.data THEN root.left <- DeleteBST(root.left, key)
  ELSE IF key > root.data THEN root.right <- DeleteBST(root.right, key)
  ELSE
    IF root.left == NULL THEN RETURN root.right
    IF root.right == NULL THEN RETURN root.left
    succ <- FindMin(root.right)
    root.data <- succ.data
    root.right <- DeleteBST(root.right, succ.data)
  RETURN root`,
    edgeCases: ['Deleting the root node itself when it has 0, 1, or 2 children.', 'Deleting a key not present returns tree unchanged.'],
    dryRun: {
      sampleInput: 'BST {50, 30, 70, 20, 40, 60, 80}, delete 50',
      steps: [
        { step: 'Match', variables: 'root = 50 (2 children)', state: 'Left=30, Right=70', note: 'Case 3 triggered' },
        { step: 'Successor', variables: 'succ = FindMin(70) = 60', state: '60 has no left child', note: 'Smallest in right subtree' },
        { step: 'Copy & Prune', variables: 'root.data=60, delete 60 in right', state: '60 -> (30, 70->R:80)', note: 'BST invariant preserved' },
      ],
      finalOutput: 'Root is 60; left 30(20,40), right 70(_,80)',
    },
    applications: ['Ordered dictionaries', 'Interval/scheduler trees'],
  },

  'dijkstra-algorithm': {
    whereUsed: ['Google Maps / GPS navigation', 'OSPF IP network routing', 'Game AI pathfinding'],
    detailedExplanation: [
      'Dijkstra greedily selects the unvisited vertex u with minimum tentative distance dist[u].',
      'Because all edge weights are >= 0, no future detour can ever produce a shorter path to u, so dist[u] is permanently finalized and its outgoing edges are relaxed.',
    ],
    pseudocode: `ALGORITHM Dijkstra(V, adj, src)
  dist[0..V-1] <- INF; dist[src] <- 0
  pq.push((0, src))
  WHILE pq NOT EMPTY DO
    (d, u) <- pq.popMin()
    IF d > dist[u] THEN CONTINUE
    FOR each (v, w) IN adj[u] DO
      IF dist[u] + w < dist[v] THEN
        dist[v] <- dist[u] + w
        pq.push((dist[v], v))`,
    edgeCases: ['Negative edge weights break greedy finalization — use Bellman-Ford instead.', 'Disconnected vertices remain INF.'],
    dryRun: {
      sampleInput: 'A->B(4), A->C(2), C->B(1), src=A',
      steps: [
        { step: 'Init', variables: 'dist[A]=0, B=∞, C=∞', state: 'pq=[(0,A)]', note: 'Start at A' },
        { step: 'Pop A', variables: 'dist[B]=4, dist[C]=2', state: 'pq=[(2,C),(4,B)]', note: 'Relax A edges' },
        { step: 'Pop C', variables: '2+1=3 < 4 -> dist[B]=3', state: 'pq=[(3,B)]', note: 'Shorter path via C!' },
        { step: 'Pop B', variables: 'dist[B]=3 finalized', state: 'A=0, B=3, C=2', note: 'Done' },
      ],
      finalOutput: 'dist[A]=0, dist[B]=3, dist[C]=2',
    },
    applications: ['Road navigation', 'Telecom routing', 'Flight/transit planners'],
  },
};

/**
 * Generates deterministic, structured fallback enrichments for any topic without a custom override
 * by deriving pseudocode, dry run, edge cases, and applications directly from the topic's own syllabus data.
 */
export function getTopicEnrichment(topic: {
  id: string;
  title: string;
  subtopics: string[];
  visualizerKind: string;
  content: TopicLearningContent;
}): TopicEnrichment {
  if (TOPIC_ENRICHMENTS[topic.id]) return TOPIC_ENRICHMENTS[topic.id];

  const c = topic.content;
  return {
    whereUsed: [
      `Core concept across ${topic.subtopics.slice(0, 2).join(' and ')}`,
      'Technical interviews, B.Tech/BCA university exams, and production systems',
    ],
    detailedExplanation: [
      c.whatIsIt,
      c.whyNeedIt,
      ...c.howItWorks,
    ],
    pseudocode: `ALGORITHM ${topic.title.replace(/[^A-Za-z0-9]/g, '')}\n${c.algorithmSteps
      .map((s, i) => `  ${i + 1}. ${s}`)
      .join('\n')}`,
    edgeCases: [
      ...c.commonMistakes,
      'Empty or minimal-size input (n = 0 or n = 1) should be guarded safely.',
    ],
    dryRun: {
      sampleInput: c.cppInputOutput.input,
      steps: c.algorithmSteps.map((s, idx) => ({
        step: `Step ${idx + 1}`,
        variables: idx === 0 ? 'Initialized' : 'Updated state',
        state: s,
        note: c.howItWorks[Math.min(idx, c.howItWorks.length - 1)] || s,
      })),
      finalOutput: c.cppInputOutput.output,
    },
    applications: [
      ...topic.subtopics.map((st) => `Used in ${st}`),
      'Core building block for higher-level algorithms',
    ],
    sortingMeta:
      topic.visualizerKind === 'sorting' || topic.id === 'heap-sort'
        ? {
            stability: topic.id === 'merge-sort' ? 'Stable' : 'In-place / Unstable (standard Lomuto/Heap)',
            inPlace: topic.id === 'merge-sort' ? 'No — O(n) auxiliary buffer' : 'Yes',
            comparisons: c.timeComplexity.average,
            swaps: topic.id === 'merge-sort' ? 'Buffer copies' : 'Partition / Heapify swaps',
            comparisonNote: c.timeComplexity.explanation,
          }
        : undefined,
  };
}
