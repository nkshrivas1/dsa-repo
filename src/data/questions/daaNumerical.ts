import { DaaMcqQuestion } from '../../types/assessment';

export const DAA_NUMERICAL_QUESTIONS: DaaMcqQuestion[] = [
  // UNIT I
  {
    id: 'daa-q181',
    number: 181,
    unitId: 'daa-unit-1',
    topicCode: '1.2',
    topicTitle: 'Complexity Analysis of Insertion Sort and Merge Sort',
    questionFormat: 'numerical',
    prompt:
      'Consider the array A = [12, 11, 13, 5, 6]. How many total element shifts (movements to the right while inserting) does standard Insertion Sort perform to sort A in ascending order?',
    numericalAnswer: 7,
    answerUnit: 'shifts',
    explanation:
      'Pass i=1 (key=11): shifts 12 (1 shift) -> [11, 12, 13, 5, 6]. Pass i=2 (key=13): 0 shifts. Pass i=3 (key=5): shifts 13, 12, 11 (3 shifts) -> [5, 11, 12, 13, 6]. Pass i=4 (key=6): shifts 13, 12, 11 (3 shifts) -> [5, 6, 11, 12, 13]. Total = 1 + 0 + 3 + 3 = 7 shifts.',
    relatedTopicId: 'insertion-sort',
  },
  {
    id: 'daa-q182',
    number: 182,
    unitId: 'daa-unit-1',
    topicCode: '1.4',
    topicTitle: 'Analysis of Recursive Algorithms (Substitution, Recursion Tree & Master Method)',
    questionFormat: 'numerical',
    prompt:
      'Given the recurrence T(n) = 2·T(n/2) + n for powers of 2 with base case T(1) = 1, compute the exact numerical value of T(16).',
    numericalAnswer: 80,
    explanation:
      'T(1) = 1, T(2) = 2(1) + 2 = 4, T(4) = 2(4) + 4 = 12, T(8) = 2(12) + 8 = 32, T(16) = 2(32) + 16 = 80 (or using closed form T(n) = n·log₂(n) + n = 16·4 + 16 = 80).',
    relatedTopicId: 'recursion-intro',
  },
  {
    id: 'daa-q183',
    number: 183,
    unitId: 'daa-unit-1',
    topicCode: '1.5',
    topicTitle: "Divide-and-Conquer & Strassen's Matrix Multiplication",
    questionFormat: 'numerical',
    prompt:
      "Using Strassen's algorithm recursively down to 1×1 base matrices, how many scalar multiplications are required to multiply two 4×4 matrices (compared to 4³ = 64 in the standard method)?",
    numericalAnswer: 49,
    answerUnit: 'scalar multiplications',
    explanation:
      'Each recursion level performs 7 submatrix multiplications instead of 8. From 4×4 to 2×2 takes 7 multiplications, and each 2×2 to 1×1 takes 7, totaling 7 × 7 = 49 scalar multiplications.',
  },

  // UNIT II
  {
    id: 'daa-q184',
    number: 184,
    unitId: 'daa-unit-2',
    topicCode: '2.2',
    topicTitle: 'Rabin-Karp Algorithm',
    questionFormat: 'numerical',
    prompt:
      'In Rabin-Karp with base d = 10 and modulus q = 11, text T = "314159265" and pattern P = "26". How many spurious hits (hash matches mod 11 where the 2-digit window does NOT equal "26") occur across all valid shifts?',
    numericalAnswer: 3,
    answerUnit: 'spurious hits',
    explanation:
      'hash("26") = 26 mod 11 = 4. The 8 valid windows mod 11 are: "31"→9, "14"→3, "41"→8, "15"→4 (spurious), "59"→4 (spurious), "92"→4 (spurious), "26"→4 (exact match), "65"→10. Total spurious hits = 3.',
  },
  {
    id: 'daa-q185',
    number: 185,
    unitId: 'daa-unit-2',
    topicCode: '2.3',
    topicTitle: 'Knuth-Morris-Pratt (KMP) Algorithm',
    questionFormat: 'numerical',
    prompt:
      'Compute the LPS (Longest Proper Prefix which is also Suffix) array for pattern P = "AABAACAABAA" (11 characters, 0-indexed). What is the value of the last entry lps[10]?',
    numericalAnswer: 5,
    explanation:
      'The full LPS array is [0, 1, 0, 1, 2, 0, 1, 2, 3, 4, 5]. For the whole string "AABAACAABAA", the longest proper prefix that equals a suffix is "AABAA" of length 5.',
  },
  {
    id: 'daa-q186',
    number: 186,
    unitId: 'daa-unit-2',
    topicCode: '2.6',
    topicTitle: 'Computational Geometry — Convex Hull',
    questionFormat: 'numerical',
    prompt:
      'Given three points p₁ = (1, 1), p₂ = (4, 3), and p₃ = (2, 5), compute the 2D cross product (p₂ - p₁) × (p₃ - p₁) = (x₂ - x₁)(y₃ - y₁) - (y₂ - y₁)(x₃ - x₁) used in Graham Scan.',
    numericalAnswer: 10,
    explanation:
      '(x₂ - x₁)(y₃ - y₁) - (y₂ - y₁)(x₃ - x₁) = (4 - 1)(5 - 1) - (3 - 1)(2 - 1) = (3)(4) - (2)(1) = 12 - 2 = 10 (positive, indicating a counterclockwise left turn).',
  },

  // UNIT III
  {
    id: 'daa-q187',
    number: 187,
    unitId: 'daa-unit-3',
    topicCode: '3.2',
    topicTitle: 'Computing a Binomial Coefficient',
    questionFormat: 'numerical',
    prompt:
      "Using Pascal's Triangle DP recurrence C(n, k) = C(n-1, k-1) + C(n-1, k), compute the exact numerical value of C(8, 3).",
    numericalAnswer: 56,
    explanation:
      'C(8, 3) = (8 × 7 × 6) / (3 × 2 × 1) = 336 / 6 = 56 (matching row 8, column 3 of Pascal’s Triangle).',
  },
  {
    id: 'daa-q188',
    number: 188,
    unitId: 'daa-unit-3',
    topicCode: '3.4',
    topicTitle: '0/1 Knapsack Problem (Dynamic Programming)',
    questionFormat: 'numerical',
    prompt:
      'Solve the 0/1 Knapsack problem with capacity W = 7 for 4 items having weights [1, 3, 4, 5] and values [1, 4, 5, 7]. What is the maximum achievable total value?',
    numericalAnswer: 9,
    explanation:
      'Choosing item 2 (weight 3, value 4) and item 3 (weight 4, value 5) uses full capacity 3 + 4 = 7 and achieves total value 4 + 5 = 9, which exceeds all other feasible combinations.',
  },
  {
    id: 'daa-q189',
    number: 189,
    unitId: 'daa-unit-3',
    topicCode: '3.5',
    topicTitle: 'Matrix-Chain Multiplication & Longest Common Subsequence (LCS)',
    questionFormat: 'numerical',
    prompt:
      'Four matrices A₁, A₂, A₃, A₄ have dimensions 10×30, 30×5, 5×60, and 60×10 respectively (p = [10, 30, 5, 60, 10]). What is the minimum number of scalar multiplications needed to compute A₁A₂A₃A₄?',
    numericalAnswer: 5000,
    answerUnit: 'scalar multiplications',
    explanation:
      'Optimal parenthesization is (A₁A₂)(A₃A₄): A₁A₂ costs 10×30×5 = 1500 (producing 10×5), A₃A₄ costs 5×60×10 = 3000 (producing 5×10), and multiplying the two results costs 10×5×10 = 500. Total = 1500 + 3000 + 500 = 5000.',
  },

  // UNIT IV
  {
    id: 'daa-q190',
    number: 190,
    unitId: 'daa-unit-4',
    topicCode: '4.3',
    topicTitle: 'Greedy Approach & Fractional Knapsack',
    questionFormat: 'numerical',
    prompt:
      'In Fractional Knapsack with capacity W = 50, three items have (weight, value): Item 1 = (10, 60), Item 2 = (20, 100), Item 3 = (30, 120). What is the maximum total profit achievable?',
    numericalAnswer: 240,
    explanation:
      'Value/weight ratios are 6, 5, and 4. Take all of Item 1 (w=10, v=60), all of Item 2 (w=20, v=100), and 20/30 = 2/3 of Item 3 (v = 2/3 × 120 = 80). Maximum profit = 60 + 100 + 80 = 240.',
  },
  {
    id: 'daa-q191',
    number: 191,
    unitId: 'daa-unit-4',
    topicCode: '4.4',
    topicTitle: "Minimum Spanning Trees — Prim's & Kruskal's Algorithms",
    questionFormat: 'numerical',
    prompt:
      'A connected undirected graph has 4 vertices {A, B, C, D} and 5 weighted edges: (A-B: 1), (A-C: 4), (B-C: 2), (B-D: 5), (C-D: 3). What is the total weight of its Minimum Spanning Tree?',
    numericalAnswer: 6,
    explanation:
      "Sorted edges: (A-B: 1), (B-C: 2), (C-D: 3), (A-C: 4), (B-D: 5). Kruskal's selects (A-B: 1), (B-C: 2), and (C-D: 3) without forming cycles. Total MST weight = 1 + 2 + 3 = 6.",
  },
  {
    id: 'daa-q192',
    number: 192,
    unitId: 'daa-unit-4',
    topicCode: '4.6',
    topicTitle: 'All-Pairs Shortest Paths (Floyd-Warshall Algorithm)',
    questionFormat: 'numerical',
    prompt:
      'In Floyd-Warshall, before iteration k = 2 we have dist[0][3] = 11, dist[0][2] = 4, and dist[2][3] = 5. What is the updated value of dist[0][3] after considering intermediate vertex k = 2?',
    numericalAnswer: 9,
    explanation:
      'dist[0][3] = min(dist[0][3], dist[0][2] + dist[2][3]) = min(11, 4 + 5) = 9.',
    relatedTopicId: 'floyd-warshall-algorithm',
  },

  // UNIT V
  {
    id: 'daa-q193',
    number: 193,
    unitId: 'daa-unit-5',
    topicCode: '5.2',
    topicTitle: 'Counting Sort',
    questionFormat: 'numerical',
    prompt:
      'Using Counting Sort (0-indexed, stable) on the array [4, 2, 2, 8, 3, 3, 1] with values in [0, 8], what 0-based index does the FIRST occurrence of value 3 occupy in the sorted output array?',
    numericalAnswer: 3,
    explanation:
      'The sorted array is [1, 2, 2, 3, 3, 4, 8]. Value 1 sits at index 0, the two 2s sit at indices 1 and 2, so the first 3 occupies 0-based index 3.',
  },
  {
    id: 'daa-q194',
    number: 194,
    unitId: 'daa-unit-5',
    topicCode: '5.4',
    topicTitle: 'Bucket Sort',
    questionFormat: 'numerical',
    prompt:
      'In Bucket Sort with n = 10 buckets indexed 0 to 9 for uniform values in [0, 1), into which bucket index ⌊n · x⌋ is the value x = 0.78 placed?',
    numericalAnswer: 7,
    explanation: 'Bucket index = ⌊10 × 0.78⌋ = ⌊7.8⌋ = 7.',
  },
  {
    id: 'daa-q195',
    number: 195,
    unitId: 'daa-unit-5',
    topicCode: '5.6',
    topicTitle: 'Two-Pointers Technique',
    questionFormat: 'numerical',
    prompt:
      'For the height array h = [1, 8, 6, 2, 5, 4, 8, 3, 7] (0-indexed), compute the maximum water area min(h[L], h[R]) · (R - L) found by the Two-Pointers algorithm.',
    numericalAnswer: 49,
    explanation:
      'At L = 1 (height 8) and R = 8 (height 7), width = 8 - 1 = 7 and bounded height = min(8, 7) = 7, giving maximum area 7 × 7 = 49.',
  },

  // UNIT VI
  {
    id: 'daa-q196',
    number: 196,
    unitId: 'daa-unit-6',
    topicCode: '6.2',
    topicTitle: 'Branch and Bound (Assignment Problem)',
    questionFormat: 'numerical',
    prompt:
      'In Branch and Bound for a 4×4 Assignment Problem with cost rows Worker 1 = [9, 2, 7, 8], Worker 2 = [6, 4, 3, 7], Worker 3 = [5, 8, 1, 8], Worker 4 = [7, 6, 9, 4], what is the initial root lower bound obtained by summing the minimum cost in each row?',
    numericalAnswer: 10,
    explanation:
      'Row minima are 2 (Worker 1), 3 (Worker 2), 1 (Worker 3), and 4 (Worker 4). Root lower bound = 2 + 3 + 1 + 4 = 10.',
  },
  {
    id: 'daa-q197',
    number: 197,
    unitId: 'daa-unit-6',
    topicCode: '6.3',
    topicTitle: 'Branch and Bound (0/1 Knapsack & Traveling Salesman Problem)',
    questionFormat: 'numerical',
    prompt:
      'A 4-city TSP cost matrix has Row 0 = [∞, 10, 15, 20], Row 1 = [12, ∞, 9, 14], Row 2 = [8, 13, ∞, 12], Row 3 = [11, 7, 10, ∞]. After subtracting row minima first and then column minima, what is the total reduction sum (root lower bound)?',
    numericalAnswer: 38,
    explanation:
      'Row minima are 10, 9, 8, 7 (sum = 34), leaving Row 0=[∞,0,5,10], Row 1=[3,∞,0,5], Row 2=[0,5,∞,4], Row 3=[4,0,3,∞]. Column minima are then 0, 0, 0, 4 (sum = 4). Total reduction = 34 + 4 = 38.',
  },
  {
    id: 'daa-q198',
    number: 198,
    unitId: 'daa-unit-6',
    topicCode: '6.4',
    topicTitle: 'Approximation Algorithms (Vertex-Cover, Set-Covering & Bin Packing)',
    questionFormat: 'numerical',
    prompt:
      'Using the First-Fit Decreasing (FFD) approximation algorithm for 1D Bin Packing with bin capacity C = 10 and item sizes [4, 8, 2, 5, 6, 3], how many bins are used?',
    numericalAnswer: 3,
    answerUnit: 'bins',
    explanation:
      'Sort descending: [8, 6, 5, 4, 3, 2]. Place 8 in Bin 1 (rem 2), 6 in Bin 2 (rem 4), 5 in Bin 3 (rem 5). Next, 4 fits in Bin 2 (rem 0), 3 fits in Bin 3 (rem 2), and 2 fits in Bin 1 (rem 0). Total = 3 bins.',
  },
];
