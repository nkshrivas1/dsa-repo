import { DaaMcqQuestion } from '../../types/assessment';

export const DAA_UNITS_1_TO_3: DaaMcqQuestion[] = [
  // =========================================================================
  // UNIT I: Analysis of Algorithms, Complexity Measures & Divide-and-Conquer
  // =========================================================================

  // Topic 1.1: Time & Space Complexity and Asymptotic Notations
  {
    id: 'daa-q1',
    number: 1,
    unitId: 'daa-unit-1',
    topicCode: '1.1',
    topicTitle: 'Time & Space Complexity and Asymptotic Notations',
    prompt:
      'Which asymptotic notation characterizes an algorithm whose running time grows strictly faster than a given function g(n), meaning lim(n→∞) f(n)/g(n) = ∞?',
    options: [
      'Big-Theta: Θ(g(n))',
      'Big-Omega: Ω(g(n))',
      'Little-oh: o(g(n))',
      'Little-omega: ω(g(n))',
    ],
    correctIndex: 3,
    explanation:
      'Little-omega ω(g(n)) denotes a lower bound that is not asymptotically tight, where f(n) dominates g(n) strictly as n approaches infinity.',
    relatedTopicId: 'asymptotic-notations',
  },
  {
    id: 'daa-q2',
    number: 2,
    unitId: 'daa-unit-1',
    topicCode: '1.1',
    topicTitle: 'Time & Space Complexity and Asymptotic Notations',
    prompt:
      'If an algorithm requires an auxiliary array of size O(log n) to store recursion stack frames during execution on an input array of size n, how is its space complexity classified?',
    options: [
      'Sub-logarithmic space complexity O(log log n)',
      'Linear total space excluding input',
      'Constant auxiliary space O(1)',
      'Logarithmic auxiliary space O(log n)',
    ],
    correctIndex: 3,
    explanation:
      'Auxiliary space measures extra memory allocated beyond the input itself; storing O(log n) stack frames yields O(log n) auxiliary space.',
    relatedTopicId: 'complexity-analysis',
  },
  {
    id: 'daa-q3',
    number: 3,
    unitId: 'daa-unit-1',
    topicCode: '1.1',
    topicTitle: 'Time & Space Complexity and Asymptotic Notations',
    prompt:
      'Arrange the following functions in strictly increasing order of asymptotic growth rate: f1(n) = n^(log₂ n), f2(n) = 2^(√(2 log₂ n)), f3(n) = n^3, f4(n) = 2^n.',
    options: ['f2, f1, f3, f4', 'f3, f2, f1, f4', 'f2, f3, f1, f4', 'f1, f2, f3, f4'],
    correctIndex: 2,
    explanation:
      'Taking log₂: log(f2)=√(2 log n), log(f3)=3 log n, log(f1)=(log n)², log(f4)=n. Comparing exponents gives f2 < f3 < f1 < f4.',
    relatedTopicId: 'asymptotic-notations',
  },
  {
    id: 'daa-q4',
    number: 4,
    unitId: 'daa-unit-1',
    topicCode: '1.1',
    topicTitle: 'Time & Space Complexity and Asymptotic Notations',
    prompt:
      'Suppose T₁(n) = O(f(n)) and T₂(n) = O(g(n)). Which statement about T₁(n) - T₂(n) is universally valid for all positive functions?',
    options: [
      'T₁(n) - T₂(n) = Θ(max(f(n), g(n))) always holds',
      'T₁(n) - T₂(n) = O(max(f(n), g(n))) when positive',
      'T₁(n) - T₂(n) = O(f(n) - g(n)) always holds',
      'T₁(n) - T₂(n) = Ω(min(f(n), g(n))) always holds',
    ],
    correctIndex: 1,
    explanation:
      'Asymptotic subtraction does not cancel tight bounds because constants hidden in Big-O can vary; only an upper bound of O(max(f(n), g(n))) holds when the difference stays non-negative.',
    relatedTopicId: 'asymptotic-notations',
  },
  {
    id: 'daa-q5',
    number: 5,
    unitId: 'daa-unit-1',
    topicCode: '1.1',
    topicTitle: 'Time & Space Complexity and Asymptotic Notations',
    prompt:
      'What does amortized time complexity guarantee over a sequence of m operations on a data structure?',
    options: [
      'Random inputs yield expected average performance per call',
      'Worst-case total time for m operations divided by m is bounded',
      'Space overhead remains strictly proportional to operation count',
      'Every individual operation finishes within the amortized bound',
    ],
    correctIndex: 1,
    explanation:
      'Amortized analysis averages the worst-case total cost across a sequence of m operations, even if occasional single operations are expensive.',
    relatedTopicId: 'complexity-analysis',
  },

  // Topic 1.2: Complexity Analysis of Insertion Sort and Merge Sort
  {
    id: 'daa-q6',
    number: 6,
    unitId: 'daa-unit-1',
    topicCode: '1.2',
    topicTitle: 'Complexity Analysis of Insertion Sort and Merge Sort',
    prompt:
      'Given an input array of size n where every element is at most k positions away from its final sorted position, what is the tight worst-case time complexity of Insertion Sort?',
    options: ['Θ(n · k)', 'Θ(n² / k)', 'Θ(n + k²)', 'Θ(n log k)'],
    correctIndex: 0,
    explanation:
      'Each of the n elements shifts left at most k times during insertion, resulting in at most n·k comparisons and shifts, i.e., Θ(nk).',
    relatedTopicId: 'insertion-sort',
  },
  {
    id: 'daa-q7',
    number: 7,
    unitId: 'daa-unit-1',
    topicCode: '1.2',
    topicTitle: 'Complexity Analysis of Insertion Sort and Merge Sort',
    prompt:
      'Why does standard array-based Merge Sort require Θ(n) auxiliary space even though its recursion tree depth is O(log n)?',
    options: [
      'A temporary buffer of size n is needed during the merge step',
      'In-place merging of two sorted subarrays cannot run in Θ(n)',
      'Each recursive call allocates a new permanent subarray',
      'Stack frames store copies of both left and right halves',
    ],
    correctIndex: 0,
    explanation:
      'Standard merging copies elements into an auxiliary array of size up to n before writing back, dominating the O(log n) call stack.',
    relatedTopicId: 'merge-sort',
  },
  {
    id: 'daa-q8',
    number: 8,
    unitId: 'daa-unit-1',
    topicCode: '1.2',
    topicTitle: 'Complexity Analysis of Insertion Sort and Merge Sort',
    prompt:
      'In an array of n distinct elements sorted in strictly descending order, how many element shifts (movements) does Insertion Sort perform?',
    options: ['n(n + 1) / 2', 'n log₂ n', 'n - 1', 'n(n - 1) / 2'],
    correctIndex: 3,
    explanation:
      'Every new element at index i (from 1 to n-1) is smaller than all i preceding elements, requiring 1 + 2 + ... + (n-1) = n(n-1)/2 shifts.',
    relatedTopicId: 'insertion-sort',
  },
  {
    id: 'daa-q9',
    number: 9,
    unitId: 'daa-unit-1',
    topicCode: '1.2',
    topicTitle: 'Complexity Analysis of Insertion Sort and Merge Sort',
    prompt:
      'Which property distinguishes Merge Sort from standard in-place Quick Sort when sorting records with duplicate keys?',
    options: [
      'Merge Sort preserves relative order of equal keys',
      'Merge Sort requires zero auxiliary memory allocations',
      'Merge Sort executes fewer comparisons on sorted arrays',
      'Merge Sort avoids recursion by using tail optimization',
    ],
    correctIndex: 0,
    explanation:
      'By selecting from the left subarray on ties (L[i] <= R[j]), Merge Sort guarantees stability, keeping equal elements in original order.',
    relatedTopicId: 'merge-sort',
  },
  {
    id: 'daa-q10',
    number: 10,
    unitId: 'daa-unit-1',
    topicCode: '1.2',
    topicTitle: 'Complexity Analysis of Insertion Sort and Merge Sort',
    prompt:
      'If Insertion Sort is used as the base case for Merge Sort whenever subarray size drops below a threshold k, what is the resulting overall time complexity?',
    options: [
      'Θ(nk log(n/k))',
      'Θ(n log n + k²)',
      'Θ(nk + n log(n/k))',
      'Θ(n²/k + k log n)',
    ],
    correctIndex: 2,
    explanation:
      'There are n/k subarrays of size k taking O(k²) each (total Θ(nk)), and merging those n/k subarrays takes log₂(n/k) levels of Θ(n) work.',
    relatedTopicId: 'merge-sort',
  },

  // Topic 1.3: Analysis of Iterative Algorithms
  {
    id: 'daa-q11',
    number: 11,
    unitId: 'daa-unit-1',
    topicCode: '1.3',
    topicTitle: 'Analysis of Iterative Algorithms',
    prompt:
      'Determine the exact asymptotic time complexity of the nested loop: for(i=1; i<=n; i*=2) { for(j=1; j<=i; j++) { sum++; } }',
    options: ['Θ(n²)', 'Θ(n)', 'Θ(log² n)', 'Θ(n log n)'],
    correctIndex: 1,
    explanation:
      'The inner loop executes 1 + 2 + 4 + ... + n times, which is a geometric series summing to 2n - 1 = Θ(n).',
    relatedTopicId: 'complexity-analysis',
  },
  {
    id: 'daa-q12',
    number: 12,
    unitId: 'daa-unit-1',
    topicCode: '1.3',
    topicTitle: 'Analysis of Iterative Algorithms',
    prompt:
      'What is the time complexity of the loop: for(i=1; i*i <= n; i++) { for(j=1; j <= n; j += i) { count++; } }?',
    options: ['Θ(√n log n)', 'Θ(n)', 'Θ(n log n)', 'Θ(n√n)'],
    correctIndex: 2,
    explanation:
      'For each i from 1 to √n, the inner loop runs n/i times. Summing n(1 + 1/2 + ... + 1/√n) = n · H_(√n) = Θ(n log √n) = Θ(n log n).',
    relatedTopicId: 'complexity-analysis',
  },
  {
    id: 'daa-q13',
    number: 13,
    unitId: 'daa-unit-1',
    topicCode: '1.3',
    topicTitle: 'Analysis of Iterative Algorithms',
    prompt:
      'Consider: int x = n; while (x > 2) { x = sqrt(x); }. How many iterations does this while loop execute in terms of n?',
    options: ['Θ(log* n)', 'Θ(√n)', 'Θ(log n)', 'Θ(log log n)'],
    correctIndex: 3,
    explanation:
      'After k steps, x becomes n^(1/2^k). Setting n^(1/2^k) = 2 gives 2^k = log₂ n, hence k = Θ(log log n).',
    relatedTopicId: 'complexity-analysis',
  },
  {
    id: 'daa-q14',
    number: 14,
    unitId: 'daa-unit-1',
    topicCode: '1.3',
    topicTitle: 'Analysis of Iterative Algorithms',
    prompt:
      'In the loop: for(i=1; i<=n; i++) { for(j=i; j<=n; j+=i) { op(); } }, what is the asymptotic number of calls to op()?',
    options: ['Θ(n√n)', 'Θ(n log log n)', 'Θ(n log n)', 'Θ(n²)'],
    correctIndex: 2,
    explanation:
      'The inner loop runs roughly n/i times for each i from 1 to n, forming the harmonic series n · Σ(1/i) = Θ(n log n).',
    relatedTopicId: 'complexity-analysis',
  },
  {
    id: 'daa-q15',
    number: 15,
    unitId: 'daa-unit-1',
    topicCode: '1.3',
    topicTitle: 'Analysis of Iterative Algorithms',
    prompt: 'What is the primary role of a loop invariant when analyzing an iterative algorithm?',
    options: [
      'To eliminate redundant memory allocations inside loops',
      'To prove correctness via initialization, maintenance, termination',
      'To compute exact CPU clock cycles for branch prediction',
      'To convert nested while loops into single-pass loops',
    ],
    correctIndex: 1,
    explanation:
      'A loop invariant establishes formal correctness by holding true before the loop, after each iteration, and upon termination.',
    relatedTopicId: 'basic-concepts-notations',
  },

  // Topic 1.4: Analysis of Recursive Algorithms (Substitution, Recursion Tree & Master Method)
  {
    id: 'daa-q16',
    number: 16,
    unitId: 'daa-unit-1',
    topicCode: '1.4',
    topicTitle: 'Analysis of Recursive Algorithms (Substitution, Recursion Tree & Master Method)',
    prompt:
      'Solve the recurrence T(n) = 2T(n/2) + n log n using the Recursion Tree or Extended Master Method.',
    options: ['Θ(n^(log₂ 3))', 'Θ(n log n)', 'Θ(n log² n)', 'Θ(n²)'],
    correctIndex: 2,
    explanation:
      'Here a=2, b=2, so n^(log_b a) = n. Since f(n) = n log¹ n matches Case 2 of the extended Master Theorem, T(n) = Θ(n log² n).',
    relatedTopicId: 'recursion-intro',
  },
  {
    id: 'daa-q17',
    number: 17,
    unitId: 'daa-unit-1',
    topicCode: '1.4',
    topicTitle: 'Analysis of Recursive Algorithms (Substitution, Recursion Tree & Master Method)',
    prompt:
      'Why does the standard Master Theorem NOT directly apply to the recurrence T(n) = 2T(n/2) + n / log n?',
    options: [
      'f(n) is smaller than n^(log_b a) by a non-polynomial factor',
      'The recurrence fails to reach a constant base case',
      'Subproblem sizes are unequal across recursive branches',
      'The branching factor a is not strictly greater than b',
    ],
    correctIndex: 0,
    explanation:
      'n / log n is asymptotically smaller than n, but not polynomially smaller (no ε > 0 satisfies n/log n = O(n^(1-ε))), falling into the gap between Cases 1 and 2.',
    relatedTopicId: 'recursion-intro',
  },
  {
    id: 'daa-q18',
    number: 18,
    unitId: 'daa-unit-1',
    topicCode: '1.4',
    topicTitle: 'Analysis of Recursive Algorithms (Substitution, Recursion Tree & Master Method)',
    prompt:
      'Using the Substitution Method to prove T(n) = 2T(⌊n/2⌋) + n is O(n log n), why does guessing T(n) ≤ c·n log n fail without subtracting a lower-order term?',
    options: [
      'The inductive step yields c·n log n + n, exceeding c·n log n',
      'Constant c must grow logarithmically with recursion depth',
      'Floor rounding violates logarithmic monotonicity for odd n',
      'Base cases at n = 1 produce division by zero errors',
    ],
    correctIndex: 0,
    explanation:
      'Substituting T(n/2) ≤ c(n/2)log(n/2) produces c·n log n - cn + n, which is only ≤ c·n log n when c ≥ 1; for general recurrences like T(n)=2T(n/2)+1, subtracting a constant is essential to cancel the +1.',
    relatedTopicId: 'recursion-intro',
  },
  {
    id: 'daa-q19',
    number: 19,
    unitId: 'daa-unit-1',
    topicCode: '1.4',
    topicTitle: 'Analysis of Recursive Algorithms (Substitution, Recursion Tree & Master Method)',
    prompt: 'What is the asymptotic solution to the asymmetric recurrence T(n) = T(n/3) + T(2n/3) + cn?',
    options: ['Θ(n²)', 'Θ(n log n)', 'Θ(n^(log₃ 2))', 'Θ(n)'],
    correctIndex: 1,
    explanation:
      'In the recursion tree, every full level sums to cn, and the longest path from root to leaf has depth log_(3/2) n, giving Θ(n log n).',
    relatedTopicId: 'recursion-intro',
  },
  {
    id: 'daa-q20',
    number: 20,
    unitId: 'daa-unit-1',
    topicCode: '1.4',
    topicTitle: 'Analysis of Recursive Algorithms (Substitution, Recursion Tree & Master Method)',
    prompt: 'Apply the Master Theorem to T(n) = 4T(n/2) + n²√n.',
    options: ['Θ(n² log n)', 'Θ(n²)', 'Θ(n²√n)', 'Θ(n³)'],
    correctIndex: 2,
    explanation:
      'n^(log₂ 4) = n². Since f(n) = n^(2.5) = Ω(n^(2+0.5)) and satisfies regularity 4(n/2)^(2.5) ≤ c·n^(2.5), Case 3 yields Θ(n²√n).',
    relatedTopicId: 'recursion-intro',
  },

  // Topic 1.5: Divide-and-Conquer & Strassen's Matrix Multiplication
  {
    id: 'daa-q21',
    number: 21,
    unitId: 'daa-unit-1',
    topicCode: '1.5',
    topicTitle: "Divide-and-Conquer & Strassen's Matrix Multiplication",
    prompt:
      "How does Strassen's Matrix Multiplication algorithm reduce the asymptotic complexity of multiplying two n × n matrices below Θ(n³)?",
    options: [
      'By computing 7 recursive submatrix products instead of 8',
      'By using Fast Fourier Transform on matrix rows',
      'By caching intermediate dot products in hash tables',
      'By transforming matrices into sparse diagonal form first',
    ],
    correctIndex: 0,
    explanation:
      'Strassen trades 1 recursive multiplication for extra matrix additions, changing T(n) = 8T(n/2) + Θ(n²) to T(n) = 7T(n/2) + Θ(n²).',
  },
  {
    id: 'daa-q22',
    number: 22,
    unitId: 'daa-unit-1',
    topicCode: '1.5',
    topicTitle: "Divide-and-Conquer & Strassen's Matrix Multiplication",
    prompt: "What is the approximate asymptotic time complexity of Strassen's Matrix Multiplication algorithm?",
    options: ['Θ(n^(2.37))', 'Θ(n² log₂ 7)', 'Θ(n^(2.50))', 'Θ(n^(2.81))'],
    correctIndex: 3,
    explanation:
      'By the Master Theorem, a = 7 and b = 2 give Θ(n^(log₂ 7)), where log₂ 7 ≈ 2.8074.',
  },
  {
    id: 'daa-q23',
    number: 23,
    unitId: 'daa-unit-1',
    topicCode: '1.5',
    topicTitle: "Divide-and-Conquer & Strassen's Matrix Multiplication",
    prompt:
      "Why is standard block matrix multiplication generally preferred over Strassen's algorithm for very small matrices (e.g., n < 32)?",
    options: [
      'Higher constant factors from 18 matrix additions dominate',
      'Floating-point division causes precision underflow',
      "Strassen's algorithm requires O(n³) auxiliary memory",
      "Strassen's algorithm fails on non-invertible input matrices",
    ],
    correctIndex: 0,
    explanation:
      'Strassen incurs significant overhead from 18 matrix additions/subtractions and recursive calls, making naive multiplication faster below a crossover threshold.',
  },
  {
    id: 'daa-q24',
    number: 24,
    unitId: 'daa-unit-1',
    topicCode: '1.5',
    topicTitle: "Divide-and-Conquer & Strassen's Matrix Multiplication",
    prompt:
      "In Strassen's algorithm, how are input matrices of dimension n × n handled when n is not an exact power of 2?",
    options: [
      'Submatrices are split unevenly using floor and ceiling',
      'The algorithm falls back to LU decomposition immediately',
      'Odd rows are processed separately using Gaussian elimination',
      'Matrices are padded with zeros to the next power of 2',
    ],
    correctIndex: 3,
    explanation:
      'Zero-padding rows and columns up to 2^⌈log₂ n⌉ preserves matrix product correctness without affecting the asymptotic Θ(n^(log₂ 7)) bound.',
  },
  {
    id: 'daa-q25',
    number: 25,
    unitId: 'daa-unit-1',
    topicCode: '1.5',
    topicTitle: "Divide-and-Conquer & Strassen's Matrix Multiplication",
    prompt:
      "Which of the following is a known practical drawback of Strassen's Matrix Multiplication compared to standard triple-loop multiplication?",
    options: [
      'It only works on symmetric positive-definite matrices',
      'It cannot be parallelized across multiple CPU cores',
      'It exhibits weaker numerical stability for floating-point values',
      'Its space complexity is asymptotically worse at Θ(n³)',
    ],
    correctIndex: 2,
    explanation:
      'Because Strassen adds and subtracts large submatrix combinations, catastrophic cancellation can slightly reduce floating-point numerical accuracy.',
  },

  // Topic 1.6: Order Statistics (Quickselect, k-th Smallest & k-th Largest)
  {
    id: 'daa-q26',
    number: 26,
    unitId: 'daa-unit-1',
    topicCode: '1.6',
    topicTitle: 'Order Statistics (Quickselect, k-th Smallest & k-th Largest)',
    prompt:
      'What is the expected (average-case) time complexity of Randomized Quickselect to find the k-th smallest element in an unsorted array of n distinct elements?',
    options: ['Θ(n)', 'Θ(k log n)', 'Θ(n log n)', 'Θ(n log k)'],
    correctIndex: 0,
    explanation:
      'Unlike Quicksort which recurses on both partitions, Quickselect recurses on only one side, yielding T(n) = T(3n/4) + Θ(n) = Θ(n) expected time.',
    relatedTopicId: 'quick-sort',
  },
  {
    id: 'daa-q27',
    number: 27,
    unitId: 'daa-unit-1',
    topicCode: '1.6',
    topicTitle: 'Order Statistics (Quickselect, k-th Smallest & k-th Largest)',
    prompt:
      'In the deterministic Median-of-Medians selection algorithm, why are elements grouped into blocks of size 5 rather than size 3?',
    options: [
      'Blocks of size 5 guarantee O(1) auxiliary space usage',
      'Finding the median of 3 elements requires sorting networks',
      'Size 3 yields T(n) = T(n/3) + T(2n/3) + O(n), which is Θ(n log n)',
      'Blocks of size 5 avoid odd-index boundary checks in C++',
    ],
    correctIndex: 2,
    explanation:
      'With group size 3, the recurrence sums to T(n/3) + T(2n/3) + O(n) = Θ(n log n), whereas size 5 gives T(n/5) + T(7n/10) + O(n) = Θ(n).',
  },
  {
    id: 'daa-q28',
    number: 28,
    unitId: 'daa-unit-1',
    topicCode: '1.6',
    topicTitle: 'Order Statistics (Quickselect, k-th Smallest & k-th Largest)',
    prompt:
      'How can a function `quickSelectSmallest(arr, n, k)` (1-indexed) be directly reused to find the k-th largest element in an array of size n?',
    options: [
      'Call quickSelectSmallest(arr, n, n - k + 1)',
      'Reverse the array first and call with index k - 1',
      'Call quickSelectSmallest(arr, n, n - k)',
      'Call quickSelectSmallest(arr, n, k + 1)',
    ],
    correctIndex: 0,
    explanation:
      'In a 1-indexed sorted array of length n, the k-th largest element sits at position n - k + 1 from the smallest.',
    relatedTopicId: 'quick-sort',
  },
  {
    id: 'daa-q29',
    number: 29,
    unitId: 'daa-unit-1',
    topicCode: '1.6',
    topicTitle: 'Order Statistics (Quickselect, k-th Smallest & k-th Largest)',
    prompt:
      'What is the worst-case time complexity of standard Quickselect when using the last element as pivot on an already sorted array?',
    options: ['Θ(k · n)', 'Θ(n)', 'Θ(n log n)', 'Θ(n²)'],
    correctIndex: 3,
    explanation:
      'Poor pivot choices shrink the partition by only 1 element per step, causing n + (n-1) + ... + 1 = Θ(n²) comparisons.',
    relatedTopicId: 'quick-sort',
  },
  {
    id: 'daa-q30',
    number: 30,
    unitId: 'daa-unit-1',
    topicCode: '1.6',
    topicTitle: 'Order Statistics (Quickselect, k-th Smallest & k-th Largest)',
    prompt:
      'How many comparisons are required in the worst case to find BOTH the minimum and maximum elements simultaneously in an array of n elements?',
    options: ['2n - 2', '⌈3n / 2⌉ - 2', 'n + log₂ n - 2', '2n - 3'],
    correctIndex: 1,
    explanation:
      'Comparing elements in pairs first (1 comparison per pair) and comparing the winner with max and loser with min takes 3 comparisons per 2 elements, totaling ⌈3n/2⌉ - 2.',
  },

  // =========================================================================
  // UNIT II: String Matching Algorithms & Computational Geometry
  // =========================================================================

  // Topic 2.1: Sequential Search & Brute-Force / Naive Pattern Matching
  {
    id: 'daa-q31',
    number: 31,
    unitId: 'daa-unit-2',
    topicCode: '2.1',
    topicTitle: 'Sequential Search & Brute-Force / Naive Pattern Matching',
    prompt:
      'In Naive Pattern Matching for a text T of length n and pattern P of length m (m ≤ n), what is the worst-case time complexity?',
    options: ['O(n log m)', 'O(n + m)', 'O(n²)', 'O(m(n - m + 1))'],
    correctIndex: 3,
    explanation:
      "There are (n - m + 1) valid shifts, and at each shift up to m character comparisons can occur (e.g., T = 'aaaa...a', P = 'aaa...b').",
  },
  {
    id: 'daa-q32',
    number: 32,
    unitId: 'daa-unit-2',
    topicCode: '2.1',
    topicTitle: 'Sequential Search & Brute-Force / Naive Pattern Matching',
    prompt:
      'When all characters in the pattern P are distinct, what is the improved worst-case time complexity of Naive String Matching if shifts advance past matched prefixes?',
    options: ['O(n · m)', 'O(m²)', 'O(n log m)', 'O(n)'],
    correctIndex: 3,
    explanation:
      'Because all pattern characters are distinct, a mismatch after k matched characters implies none of those k positions can start a match, allowing a jump of k characters and O(n) total comparisons.',
  },
  {
    id: 'daa-q33',
    number: 33,
    unitId: 'daa-unit-2',
    topicCode: '2.1',
    topicTitle: 'Sequential Search & Brute-Force / Naive Pattern Matching',
    prompt:
      'What is the average-case number of comparisons performed by Sequential Search on an array of n elements when the target is present with uniform probability?',
    options: ['n / 2', '(n + 1) / 2', 'n - 1', 'log₂ n'],
    correctIndex: 1,
    explanation:
      'Averaging 1 + 2 + ... + n comparisons over n equally likely positions gives [n(n+1)/2] / n = (n+1)/2.',
    relatedTopicId: 'linear-search',
  },
  {
    id: 'daa-q34',
    number: 34,
    unitId: 'daa-unit-2',
    topicCode: '2.1',
    topicTitle: 'Sequential Search & Brute-Force / Naive Pattern Matching',
    prompt:
      'Why does standard Naive String Matching suffer from redundant work upon a mismatch at pattern index j > 0?',
    options: [
      'It discards information gained from previously matched characters',
      'It allocates O(n) backtracking pointers per comparison',
      'It recomputes character hashes from scratch at every shift',
      'It requires sorting the text alphabet before scanning',
    ],
    correctIndex: 0,
    explanation:
      'Naive matching shifts the pattern by just 1 position and re-compares characters of T that were already matched in the previous attempt.',
  },
  {
    id: 'daa-q35',
    number: 35,
    unitId: 'daa-unit-2',
    topicCode: '2.1',
    topicTitle: 'Sequential Search & Brute-Force / Naive Pattern Matching',
    prompt:
      "If T = '000010001010001' (n = 15) and P = '0001' (m = 4), how many valid shifts does the Naive String Matching algorithm evaluate?",
    options: ['15', '12', '11', '4'],
    correctIndex: 1,
    explanation:
      'Valid shifts range from s = 0 to s = n - m = 15 - 4 = 11, which is 11 - 0 + 1 = 12 shifts.',
  },

  // Topic 2.2: Rabin-Karp Algorithm
  {
    id: 'daa-q36',
    number: 36,
    unitId: 'daa-unit-2',
    topicCode: '2.2',
    topicTitle: 'Rabin-Karp Algorithm',
    prompt:
      'What mechanism allows the Rabin-Karp algorithm to compute the hash of the next substring window in O(1) time?',
    options: [
      'Rolling hash using modular arithmetic',
      'Binary search over sorted suffix indices',
      'Bitwise XOR accumulation over alphabet characters',
      'Prefix-suffix failure function table',
    ],
    correctIndex: 0,
    explanation:
      "Rabin-Karp removes the leading character's high-order contribution, multiplies by base d, adds the trailing character, and takes modulo q in O(1).",
  },
  {
    id: 'daa-q37',
    number: 37,
    unitId: 'daa-unit-2',
    topicCode: '2.2',
    topicTitle: 'Rabin-Karp Algorithm',
    prompt: "In the Rabin-Karp algorithm, what is a 'spurious hit'?",
    options: [
      'A hash match where the actual substrings differ',
      'A hash mismatch caused by integer overflow in modulo q',
      'An out-of-bounds index when shifting past n - m',
      'A prime modulus q smaller than the alphabet size d',
    ],
    correctIndex: 0,
    explanation:
      'A spurious hit occurs when hash(P) ≡ hash(T[s..s+m-1]) (mod q), yet character-by-character verification reveals the strings are unequal.',
  },
  {
    id: 'daa-q38',
    number: 38,
    unitId: 'daa-unit-2',
    topicCode: '2.2',
    topicTitle: 'Rabin-Karp Algorithm',
    prompt:
      'What is the worst-case time complexity of Rabin-Karp when a poor prime modulus q causes every shift to produce a spurious hit?',
    options: ['O(n + m)', 'O(m(n - m + 1))', 'O(n log m)', 'O(q · n)'],
    correctIndex: 1,
    explanation:
      'If every shift triggers a hash collision, Rabin-Karp verifies all m characters at each of the (n - m + 1) shifts, degrading to naive O(m(n-m+1)).',
  },
  {
    id: 'daa-q39',
    number: 39,
    unitId: 'daa-unit-2',
    topicCode: '2.2',
    topicTitle: 'Rabin-Karp Algorithm',
    prompt:
      'For which application scenario does Rabin-Karp provide a major practical advantage over KMP?',
    options: [
      'Simultaneous multi-pattern search and 2D matrix pattern matching',
      'Guaranteeing deterministic O(n) worst-case single-pattern search',
      'Finding lexicographically smallest cyclic rotations in O(1) space',
      'Searching strings over an infinite Unicode alphabet without hashing',
    ],
    correctIndex: 0,
    explanation:
      'Rabin-Karp can store hashes of k patterns in a hash set and check all k patterns against each text window in O(1) expected time.',
  },
  {
    id: 'daa-q40',
    number: 40,
    unitId: 'daa-unit-2',
    topicCode: '2.2',
    topicTitle: 'Rabin-Karp Algorithm',
    prompt:
      'Why should the modulus q in Rabin-Karp be chosen as a sufficiently large prime number?',
    options: [
      'To avoid multiplying by the radix d during window shifts',
      'To minimize collision probability (~1/q) while fitting in a word',
      'To ensure modular inverses exist for backward string scanning',
      'To guarantee zero hash collisions for all strings of length m',
    ],
    correctIndex: 1,
    explanation:
      'A large prime q spreads hash values uniformly across residues 0..q-1, reducing expected spurious hits to O(n/q).',
  },

  // Topic 2.3: Knuth-Morris-Pratt (KMP) Algorithm
  {
    id: 'daa-q41',
    number: 41,
    unitId: 'daa-unit-2',
    topicCode: '2.3',
    topicTitle: 'Knuth-Morris-Pratt (KMP) Algorithm',
    prompt:
      'What does the LPS (Longest Proper Prefix which is also Suffix) array entry lps[i] represent in the KMP algorithm?',
    options: [
      'Number of mismatches allowed before shifting P by m',
      'Length of longest proper prefix of P[0..i] matching its suffix',
      'Total occurrences of character P[i] in prefix P[0..i]',
      'Distance to the next occurrence of P[0] after index i',
    ],
    correctIndex: 1,
    explanation:
      'lps[i] stores the length of the longest proper prefix of substring P[0..i] that is also a suffix of P[0..i].',
  },
  {
    id: 'daa-q42',
    number: 42,
    unitId: 'daa-unit-2',
    topicCode: '2.3',
    topicTitle: 'Knuth-Morris-Pratt (KMP) Algorithm',
    prompt: "Compute the LPS (prefix function) array for the pattern P = 'ABABACA' (0-indexed).",
    options: [
      '[0, 0, 1, 2, 1, 0, 1]',
      '[0, 1, 2, 3, 4, 0, 1]',
      '[0, 0, 1, 2, 3, 0, 1]',
      '[0, 0, 0, 1, 2, 0, 1]',
    ],
    correctIndex: 2,
    explanation:
      "Prefixes: 'A'->0, 'AB'->0, 'ABA'->1 ('A'), 'ABAB'->2 ('AB'), 'ABABA'->3 ('ABA'), 'ABABAC'->0, 'ABABACA'->1 ('A').",
  },
  {
    id: 'daa-q43',
    number: 43,
    unitId: 'daa-unit-2',
    topicCode: '2.3',
    topicTitle: 'Knuth-Morris-Pratt (KMP) Algorithm',
    prompt:
      'What are the preprocessing and matching time complexities of the KMP algorithm for pattern length m and text length n?',
    options: [
      'Preprocessing O(m), Matching O(n + m log m)',
      'Preprocessing O(m), Matching O(n)',
      'Preprocessing O(m log m), Matching O(n log m)',
      'Preprocessing O(m²), Matching O(n)',
    ],
    correctIndex: 1,
    explanation:
      'Both the LPS table construction and the text scan advance their main pointers monotonically and decrease prefix length at most as many times as it increases, giving Θ(m) and Θ(n).',
  },
  {
    id: 'daa-q44',
    number: 44,
    unitId: 'daa-unit-2',
    topicCode: '2.3',
    topicTitle: 'Knuth-Morris-Pratt (KMP) Algorithm',
    prompt:
      'During KMP text scanning, when a mismatch occurs at text index i and pattern index j > 0, how are indices i and j updated?',
    options: [
      'Both i and j are incremented by lps[j - 1]',
      'i is incremented by 1; j is reset to 0',
      'i is decremented by lps[j]; j is set to 0',
      'i stays unchanged; j is updated to lps[j - 1]',
    ],
    correctIndex: 3,
    explanation:
      'The text pointer i never moves backward; instead, pattern pointer j falls back to lps[j - 1] to align the longest matching prefix.',
  },
  {
    id: 'daa-q45',
    number: 45,
    unitId: 'daa-unit-2',
    topicCode: '2.3',
    topicTitle: 'Knuth-Morris-Pratt (KMP) Algorithm',
    prompt:
      "How can KMP's LPS array determine in O(n) time whether a string S of length n is formed by repeating a smaller substring?",
    options: [
      'Check if lps[n - 1] == n / 2 for any string length',
      'Check if lps[n - 1] > 0 and n % (n - lps[n - 1]) == 0',
      'Check if lps[n - 1] is a prime divisor of string length n',
      'Check if all entries in the LPS array are strictly positive',
    ],
    correctIndex: 1,
    explanation:
      'If S = u^k (k ≥ 2), the shortest period length is p = n - lps[n - 1], which must evenly divide n with lps[n - 1] > 0.',
  },

  // Topic 2.4: Data Structures for String Processing — Trie (Prefix Tree)
  {
    id: 'daa-q46',
    number: 46,
    unitId: 'daa-unit-2',
    topicCode: '2.4',
    topicTitle: 'Data Structures for String Processing — Trie (Prefix Tree)',
    prompt:
      'What is the time complexity to search for a query string of length L in a standard Trie containing N words over a fixed alphabet Σ?',
    options: ['O(N · L)', 'O(L · log N)', 'O(log(N · L))', 'O(L)'],
    correctIndex: 3,
    explanation:
      'Searching traverses one node per character of the query string, taking O(L) time independent of the total number of stored words N.',
  },
  {
    id: 'daa-q47',
    number: 47,
    unitId: 'daa-unit-2',
    topicCode: '2.4',
    topicTitle: 'Data Structures for String Processing — Trie (Prefix Tree)',
    prompt:
      'Why must each node in a standard Trie store an explicit boolean flag (such as `isEndOfWord`)?',
    options: [
      'To compress single-child chains into radix edges',
      'To distinguish complete inserted words from mere prefixes',
      'To balance tree height when keys arrive in sorted order',
      'To prevent infinite loops during depth-first traversal',
    ],
    correctIndex: 1,
    explanation:
      "If both 'cat' and 'cater' are inserted, the node for 't' is an internal node; `isEndOfWord` confirms 'cat' itself is a valid key.",
  },
  {
    id: 'daa-q48',
    number: 48,
    unitId: 'daa-unit-2',
    topicCode: '2.4',
    topicTitle: 'Data Structures for String Processing — Trie (Prefix Tree)',
    prompt:
      'What is the primary memory disadvantage of an array-based Trie node representation over an alphabet of size |Σ|?',
    options: [
      'Every node allocates |Σ| pointers even if most are null',
      'Trie nodes cannot share common prefixes across keys',
      'Pointer chasing causes O(log |Σ|) lookup overhead per character',
      'Deletion of a word requires rebuilding the entire tree',
    ],
    correctIndex: 0,
    explanation:
      'With M total nodes and alphabet size |Σ|, storing a fixed child pointer array per node consumes O(M · |Σ|) space, mostly null pointers.',
  },
  {
    id: 'daa-q49',
    number: 49,
    unitId: 'daa-unit-2',
    topicCode: '2.4',
    topicTitle: 'Data Structures for String Processing — Trie (Prefix Tree)',
    prompt:
      'How does a Compressed Trie (Radix Tree / Patricia Trie) optimize space compared to a standard Trie?',
    options: [
      'It restricts maximum tree depth to O(log N)',
      'It replaces character edges with Bloom filters at each level',
      'It merges chains of single-child nodes into single edge labels',
      'It stores only leaf nodes and hashes all internal prefixes',
    ],
    correctIndex: 2,
    explanation:
      'By collapsing non-branching paths into multi-character edge labels, a Radix Tree bounds the number of nodes to O(N) for N keys.',
  },
  {
    id: 'daa-q50',
    number: 50,
    unitId: 'daa-unit-2',
    topicCode: '2.4',
    topicTitle: 'Data Structures for String Processing — Trie (Prefix Tree)',
    prompt: 'Which problem is ideally solved using a bitwise Trie storing 32-bit integers from MSB to LSB?',
    options: [
      'Finding two array elements with maximum bitwise XOR',
      'Sorting integers stably in O(n) worst-case time',
      'Detecting negative-weight cycles in sparse graphs',
      'Finding the median of a dynamic stream in O(1) time',
    ],
    correctIndex: 0,
    explanation:
      'Walking a bitwise Trie from MSB to LSB and greedily taking the opposite bit branch at each level finds the maximum XOR partner in O(32) = O(1) time.',
  },

  // Topic 2.5: Computational Geometry — Closest-Pair Problem
  {
    id: 'daa-q51',
    number: 51,
    unitId: 'daa-unit-2',
    topicCode: '2.5',
    topicTitle: 'Computational Geometry — Closest-Pair Problem',
    prompt:
      'What is the optimal asymptotic time complexity of the Divide-and-Conquer algorithm for finding the closest pair among n points in the 2D Euclidean plane?',
    options: ['O(n√n)', 'O(n log² n)', 'O(n log n)', 'O(n²)'],
    correctIndex: 2,
    explanation:
      'By pre-sorting points by x and y coordinates and maintaining sorted y-order during recursion, T(n) = 2T(n/2) + O(n) achieves O(n log n).',
  },
  {
    id: 'daa-q52',
    number: 52,
    unitId: 'daa-unit-2',
    topicCode: '2.5',
    topicTitle: 'Computational Geometry — Closest-Pair Problem',
    prompt:
      'In the 2D Closest-Pair Divide-and-Conquer algorithm, let δ = min(δ_L, δ_R). For a point p in the vertical strip of width 2δ, at most how many subsequent y-sorted points in the strip need to be checked?',
    options: ['At most 7 points', 'At most √n points', 'At most 15 points', 'At most 3 points'],
    correctIndex: 0,
    explanation:
      'A δ × 2δ rectangle divided into eight (δ/2) × (δ/2) squares can hold at most 1 point per square (since min distance on each side is δ), leaving at most 7 other points.',
  },
  {
    id: 'daa-q53',
    number: 53,
    unitId: 'daa-unit-2',
    topicCode: '2.5',
    topicTitle: 'Computational Geometry — Closest-Pair Problem',
    prompt:
      'Why does the Closest-Pair algorithm sort points by y-coordinate BEFORE starting recursion rather than sorting the strip inside every recursive call?',
    options: [
      'Sorting inside recursion raises complexity from O(n log n) to O(n log² n)',
      'Pre-sorting eliminates the need to check cross-boundary pairs',
      'Strip points cannot be compared by y-coordinate after splitting',
      'In-place sorting corrupts the x-coordinate median partition',
    ],
    correctIndex: 0,
    explanation:
      'Sorting the strip of size O(n) at every level produces T(n) = 2T(n/2) + O(n log n) = O(n log² n); partitioning a pre-sorted y-array takes O(n).',
  },
  {
    id: 'daa-q54',
    number: 54,
    unitId: 'daa-unit-2',
    topicCode: '2.5',
    topicTitle: 'Computational Geometry — Closest-Pair Problem',
    prompt:
      'What happens in the Closest-Pair algorithm if two input points share identical (x, y) coordinates?',
    options: [
      'The algorithm throws a collinearity division-by-zero error',
      'It correctly returns distance δ = 0 in O(n log n) time',
      'The vertical strip shrinks to width zero and loops infinitely',
      'One duplicate must be removed before divide-and-conquer',
    ],
    correctIndex: 1,
    explanation:
      'Duplicate points end up adjacent in sorted order, yielding Euclidean distance 0, which trivially remains the global minimum.',
  },
  {
    id: 'daa-q55',
    number: 55,
    unitId: 'daa-unit-2',
    topicCode: '2.5',
    topicTitle: 'Computational Geometry — Closest-Pair Problem',
    prompt:
      'What is the time complexity of the brute-force approach to the Closest-Pair problem in d-dimensional space for n points?',
    options: ['O(2^d · n)', 'O(d · n log n)', 'O(n^d)', 'O(d · n²)'],
    correctIndex: 3,
    explanation:
      'There are n(n-1)/2 pairs of points, and computing Euclidean distance between two d-dimensional points takes O(d) time, giving O(d · n²).',
  },

  // Topic 2.6: Computational Geometry — Convex Hull
  {
    id: 'daa-q56',
    number: 56,
    unitId: 'daa-unit-2',
    topicCode: '2.6',
    topicTitle: 'Computational Geometry — Convex Hull',
    prompt:
      'In Graham Scan for computing the 2D Convex Hull of n points, how is the initial anchor point p₀ selected?',
    options: [
      'The centroid (average x and y) of all n points',
      'The point with maximum Euclidean distance from the origin',
      'The point with the lowest y-coordinate (leftmost on ties)',
      'Any random interior point inside the bounding box',
    ],
    correctIndex: 2,
    explanation:
      'The lowest (and leftmost if tied) point is guaranteed to be an extreme vertex on the convex hull boundary.',
  },
  {
    id: 'daa-q57',
    number: 57,
    unitId: 'daa-unit-2',
    topicCode: '2.6',
    topicTitle: 'Computational Geometry — Convex Hull',
    prompt:
      'How does Graham Scan determine whether three consecutive points (p₁, p₂, p₃) form a left turn (counterclockwise) or a right turn without using trigonometric functions?',
    options: [
      'By computing the dot product (p₂ - p₁) · (p₃ - p₁)',
      'By checking the sign of the 2D cross product (p₂ - p₁) × (p₃ - p₁)',
      'By comparing Euclidean lengths |p₂ - p₁| and |p₃ - p₂|',
      'By solving a 3 × 3 linear system via Gaussian elimination',
    ],
    correctIndex: 1,
    explanation:
      'The 2D cross product (x₂-x₁)(y₃-y₁) - (y₂-y₁)(x₃-x₁) is positive for a left turn, negative for a right turn, and zero if collinear.',
  },
  {
    id: 'daa-q58',
    number: 58,
    unitId: 'daa-unit-2',
    topicCode: '2.6',
    topicTitle: 'Computational Geometry — Convex Hull',
    prompt:
      'What is the overall time complexity of Graham Scan for n points in the plane, and which step dominates?',
    options: [
      'O(n log n) dominated by polar angle sorting',
      'O(n h) dominated by hull boundary wrapping',
      'O(n) dominated by finding the bottom-most vertex',
      'O(n²) dominated by stack pop operations',
    ],
    correctIndex: 0,
    explanation:
      'Sorting the n - 1 points by polar angle around p₀ takes O(n log n), while the stack scan pushes and pops each point at most once in O(n).',
  },
  {
    id: 'daa-q59',
    number: 59,
    unitId: 'daa-unit-2',
    topicCode: '2.6',
    topicTitle: 'Computational Geometry — Convex Hull',
    prompt:
      'What is the output-sensitive time complexity of Jarvis March (Gift Wrapping) when a set of n points has h vertices on its convex hull?',
    options: ['O(h² log n)', 'O(n + h log h)', 'O(n · h)', 'O(n log h)'],
    correctIndex: 2,
    explanation:
      'Jarvis March finds each of the h hull vertices by scanning all n points to pick the smallest polar angle, taking O(nh) time.',
  },
  {
    id: 'daa-q60',
    number: 60,
    unitId: 'daa-unit-2',
    topicCode: '2.6',
    topicTitle: 'Computational Geometry — Convex Hull',
    prompt: "During Graham Scan's stack traversal, when is the top point of the stack popped?",
    options: [
      'Whenever three points form an acute interior angle',
      'Whenever the next point has a larger x-coordinate',
      'Whenever the distance to current exceeds the stack average',
      'Whenever (next_to_top, top, current) makes a non-left turn',
    ],
    correctIndex: 3,
    explanation:
      'A right turn or collinearity indicates that the current stack top lies inside or along the edge of the hull and must be popped.',
  },

  // =========================================================================
  // UNIT III: Dynamic Programming
  // =========================================================================

  // Topic 3.1: Introduction to Dynamic Programming (Optimal Substructure & Overlapping Subproblems)
  {
    id: 'daa-q61',
    number: 61,
    unitId: 'daa-unit-3',
    topicCode: '3.1',
    topicTitle: 'Introduction to Dynamic Programming (Optimal Substructure & Overlapping Subproblems)',
    prompt:
      'Which two fundamental problem properties justify using Dynamic Programming over pure Divide-and-Conquer?',
    options: [
      'Optimal substructure and overlapping subproblems',
      'Monotonicity and strict convexity of constraints',
      'Independent subproblems and polynomial state space',
      'Greedy choice property and matroid independence',
    ],
    correctIndex: 0,
    explanation:
      'DP requires optimal solutions to be built from optimal subsolutions (optimal substructure) and subproblems to recur repeatedly (overlapping subproblems).',
  },
  {
    id: 'daa-q62',
    number: 62,
    unitId: 'daa-unit-3',
    topicCode: '3.1',
    topicTitle: 'Introduction to Dynamic Programming (Optimal Substructure & Overlapping Subproblems)',
    prompt:
      'Why does standard Dynamic Programming NOT apply to finding the Longest Simple Path between two vertices in a general directed graph with positive cycles?',
    options: [
      'Shortest path subproblems always have negative weights',
      'Edge weights cannot be stored in a 2D adjacency table',
      'The problem has exponential number of vertices',
      'Subproblems are not independent due to the no-repeat-vertex rule',
    ],
    correctIndex: 3,
    explanation:
      'In longest simple path, using a vertex in one subpath forbids reusing it in the complementary subpath, violating subproblem independence.',
  },
  {
    id: 'daa-q63',
    number: 63,
    unitId: 'daa-unit-3',
    topicCode: '3.1',
    topicTitle: 'Introduction to Dynamic Programming (Optimal Substructure & Overlapping Subproblems)',
    prompt: 'Compare bottom-up tabulation with top-down memoization in Dynamic Programming:',
    options: [
      'Memoization only solves reachable subproblems; tabulation solves all',
      'Memoization eliminates the need for base case initialization',
      'Tabulation always uses asymptotically less memory than memoization',
      'Tabulation avoids optimal substructure checks during transitions',
    ],
    correctIndex: 0,
    explanation:
      'Top-down memoization evaluates only subproblems demanded by the recursion, whereas bottom-up tabulation systematically fills every state in topological order.',
  },
  {
    id: 'daa-q64',
    number: 64,
    unitId: 'daa-unit-3',
    topicCode: '3.1',
    topicTitle: 'Introduction to Dynamic Programming (Optimal Substructure & Overlapping Subproblems)',
    prompt:
      'What is the time complexity of computing the n-th Fibonacci number using DP with memoization versus naive recursion?',
    options: [
      'Memoized: O(log n), Naive: O(n²)',
      'Memoized: O(n), Naive: O(2^n)',
      'Memoized: O(1), Naive: O(2^n)',
      'Memoized: O(n²), Naive: O(n!)',
    ],
    correctIndex: 1,
    explanation:
      'Memoization caches each of the n+1 states F(0)..F(n) once in O(n) total time, compared to exponential O(φ^n) ≈ O(2^n) calls in naive recursion.',
    relatedTopicId: 'recursion-intro',
  },
  {
    id: 'daa-q65',
    number: 65,
    unitId: 'daa-unit-3',
    topicCode: '3.1',
    topicTitle: 'Introduction to Dynamic Programming (Optimal Substructure & Overlapping Subproblems)',
    prompt:
      'In DP state design, why must the dependency graph of subproblems form a Directed Acyclic Graph (DAG)?',
    options: [
      'To allow binary search over intermediate state values',
      'To guarantee that greedy local choices remain globally optimal',
      'To restrict the state transition table to one dimension',
      'To ensure a valid evaluation order without circular dependencies',
    ],
    correctIndex: 3,
    explanation:
      'Cycles in subproblem dependencies would cause infinite recursion in top-down DP or undefined values in bottom-up tabulation.',
  },

  // Topic 3.2: Computing a Binomial Coefficient
  {
    id: 'daa-q66',
    number: 66,
    unitId: 'daa-unit-3',
    topicCode: '3.2',
    topicTitle: 'Computing a Binomial Coefficient',
    prompt:
      "Which recurrence relation forms the basis of Dynamic Programming (Pascal's Triangle) for computing C(n, k)?",
    options: [
      'C(n, k) = C(n, k - 1) + C(n - 1, k)',
      'C(n, k) = C(n - 1, k - 1) + C(n - 1, k)',
      'C(n, k) = C(n - 1, k) · C(n - 1, k - 1)',
      'C(n, k) = 2 · C(n - 1, k - 1)',
    ],
    correctIndex: 1,
    explanation:
      "Pascal's identity splits subsets of size k into those including the n-th element (C(n-1, k-1)) and those excluding it (C(n-1, k)).",
  },
  {
    id: 'daa-q67',
    number: 67,
    unitId: 'daa-unit-3',
    topicCode: '3.2',
    topicTitle: 'Computing a Binomial Coefficient',
    prompt:
      'What are the time and optimized auxiliary space complexities for computing C(n, k) via bottom-up Dynamic Programming?',
    options: [
      'Time Θ(n²), Space Θ(1)',
      'Time Θ(n + k), Space Θ(n)',
      'Time Θ(n · k), Space Θ(k)',
      'Time Θ(k²), Space Θ(n · k)',
    ],
    correctIndex: 2,
    explanation:
      'Filling rows up to n and columns up to k takes Θ(nk) additions, and updating a 1D array of size k+1 from right to left uses Θ(k) space.',
  },
  {
    id: 'daa-q68',
    number: 68,
    unitId: 'daa-unit-3',
    topicCode: '3.2',
    topicTitle: 'Computing a Binomial Coefficient',
    prompt:
      "When optimizing Pascal's Triangle DP to a single 1D array `dp[0..k]`, why must the inner loop iterate `j` from `min(i, k)` DOWN to `1`?",
    options: [
      'To exploit CPU cache prefetching in reverse order',
      'To avoid overwriting dp[j - 1] needed for the current row',
      'To ensure base case dp[0] = 1 is updated last',
      'To prevent integer overflow on large binomial coefficients',
    ],
    correctIndex: 1,
    explanation:
      "Updating left-to-right would overwrite dp[j-1] with the new row's value before dp[j] can read the previous row's dp[j-1].",
  },
  {
    id: 'daa-q69',
    number: 69,
    unitId: 'daa-unit-3',
    topicCode: '3.2',
    topicTitle: 'Computing a Binomial Coefficient',
    prompt:
      'Why is the DP table approach for C(n, k) preferred over computing n! / (k!(n-k)!) directly in standard integer arithmetic?',
    options: [
      'DP computes exact values in O(1) arithmetic operations',
      "Pascal's identity works for negative non-integer values of k",
      'Intermediate factorials overflow long before the final C(n, k) does',
      'Factorial division requires floating-point square roots',
    ],
    correctIndex: 2,
    explanation:
      'Even when C(n, k) fits in a 64-bit integer (e.g., C(60, 30)), 60! far exceeds 64-bit integer capacity, whereas DP uses only addition.',
  },
  {
    id: 'daa-q70',
    number: 70,
    unitId: 'daa-unit-3',
    topicCode: '3.2',
    topicTitle: 'Computing a Binomial Coefficient',
    prompt: 'How can symmetry of binomial coefficients further reduce computation time when k > n / 2?',
    options: [
      'Replace C(n, k) with C(n - k, k)',
      'Replace C(n, k) with C(n, n - k)',
      'Replace C(n, k) with 2^n - C(n, k)',
      'Replace C(n, k) with C(k, n - k)',
    ],
    correctIndex: 1,
    explanation:
      'Since C(n, k) = C(n, n - k), replacing k with min(k, n - k) cuts work whenever k > n/2.',
  },

  // Topic 3.3: Memory Functions (Top-Down Memoization)
  {
    id: 'daa-q71',
    number: 71,
    unitId: 'daa-unit-3',
    topicCode: '3.3',
    topicTitle: 'Memory Functions (Top-Down Memoization)',
    prompt:
      "In Anany Levitin's framework, how do 'Memory Functions' combine top-down recursion and bottom-up DP?",
    options: [
      'They compress 2D DP tables into hash maps using LRU eviction',
      'They use top-down recursion while caching solved states in a table',
      'They convert recursive functions into iterative stack machines',
      'They prefill the entire DP table bottom-up, then binary search it',
    ],
    correctIndex: 1,
    explanation:
      'Memory functions solve only the necessary subproblems top-down and record each computed result in a table initialized with sentinel values (e.g., -1).',
  },
  {
    id: 'daa-q72',
    number: 72,
    unitId: 'daa-unit-3',
    topicCode: '3.3',
    topicTitle: 'Memory Functions (Top-Down Memoization)',
    prompt:
      'For which problem instance does a Memory Function outperform pure bottom-up tabulation in practice?',
    options: [
      'When many states in the DP table are unreachable from the target',
      'When state transitions require sorting all prior states',
      'When every single subproblem state must be visited anyway',
      'When recursion depth exceeds operating system stack limits',
    ],
    correctIndex: 0,
    explanation:
      'In sparse state spaces (such as 0/1 Knapsack with large capacity W and few items), top-down memory functions skip unreachable capacity states.',
  },
  {
    id: 'daa-q73',
    number: 73,
    unitId: 'daa-unit-3',
    topicCode: '3.3',
    topicTitle: 'Memory Functions (Top-Down Memoization)',
    prompt:
      'What is the main runtime overhead of Memory Functions compared to an equivalent bottom-up tabular DP?',
    options: [
      'Inability to reconstruct the optimal solution path',
      'Requirement to sort subproblems before every recursive call',
      'Asymptotically higher big-O time complexity',
      'Function call stack overhead and repeated sentinel checks',
    ],
    correctIndex: 3,
    explanation:
      'While asymptotically identical on dense state spaces, recursion incurs call-stack frames and conditional table lookups at each step.',
  },
  {
    id: 'daa-q74',
    number: 74,
    unitId: 'daa-unit-3',
    topicCode: '3.3',
    topicTitle: 'Memory Functions (Top-Down Memoization)',
    prompt:
      'Why must the sentinel value used to initialize a Memory Function lookup table (e.g., -1) never be a valid subproblem answer?',
    options: [
      'Compilers optimize away comparisons against valid return values',
      'Negative numbers trigger signed overflow in array indexing',
      'Sentinel collisions corrupt adjacent memory cells in the table',
      'Otherwise valid answers equal to the sentinel get recomputed',
    ],
    correctIndex: 3,
    explanation:
      'If a valid answer equals the sentinel (e.g., 0 when 0 is the sentinel), the algorithm mistakes a solved state for an unvisited one and loses memoization.',
  },
  {
    id: 'daa-q75',
    number: 75,
    unitId: 'daa-unit-3',
    topicCode: '3.3',
    topicTitle: 'Memory Functions (Top-Down Memoization)',
    prompt:
      'When applying Memory Functions to the 0/1 Knapsack problem with n items and capacity W, what is the worst-case time and space complexity?',
    options: [
      'Time O(n log W), Space O(n · W)',
      'Time O(n + W), Space O(W)',
      'Time O(n · W), Space O(n · W)',
      'Time O(2^n), Space O(n)',
    ],
    correctIndex: 2,
    explanation:
      'The memoization table has (n + 1) × (W + 1) entries, and each entry takes O(1) work to compute once, yielding O(nW) time and space.',
  },

  // Topic 3.4: 0/1 Knapsack Problem (Dynamic Programming)
  {
    id: 'daa-q76',
    number: 76,
    unitId: 'daa-unit-3',
    topicCode: '3.4',
    topicTitle: '0/1 Knapsack Problem (Dynamic Programming)',
    prompt:
      'What is the DP recurrence for 0/1 Knapsack where dp[i][w] is max value using first i items with capacity w, and item i has weight wt[i] and value val[i] (for wt[i] ≤ w)?',
    options: [
      'dp[i][w] = min(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])',
      'dp[i][w] = dp[i-1][w] + dp[i-1][w - wt[i]]',
      'dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])',
      'dp[i][w] = max(dp[i-1][w], val[i] + dp[i][w - wt[i]])',
    ],
    correctIndex: 2,
    explanation:
      'Each item can be used at most once, so including item i transitions from row i - 1 at remaining capacity w - wt[i].',
  },
  {
    id: 'daa-q77',
    number: 77,
    unitId: 'daa-unit-3',
    topicCode: '3.4',
    topicTitle: '0/1 Knapsack Problem (Dynamic Programming)',
    prompt:
      "Why is the O(n · W) time complexity of 0/1 Knapsack classified as 'pseudo-polynomial' rather than strictly polynomial?",
    options: [
      'Because sorting items by value density requires O(n log n) extra time',
      'Because W must be a prime number for table indexing',
      'Because reconstructing chosen items takes exponential backtracking',
      'Because W is a value whose binary encoding takes only log₂ W bits',
    ],
    correctIndex: 3,
    explanation:
      'Input size of capacity W is b = log₂ W bits, so W = 2^b; running in O(nW) = O(n · 2^b) is exponential in the bit-length of W.',
  },
  {
    id: 'daa-q78',
    number: 78,
    unitId: 'daa-unit-3',
    topicCode: '3.4',
    topicTitle: '0/1 Knapsack Problem (Dynamic Programming)',
    prompt:
      'How does the 1D space-optimized DP loop for 0/1 Knapsack differ from the Unbounded Knapsack loop?',
    options: [
      '0/1 Knapsack iterates capacity w from wt[i] up to W',
      '0/1 Knapsack sorts items by weight before running DP',
      '0/1 Knapsack requires two separate 1D arrays of size n',
      '0/1 Knapsack iterates capacity w from W down to wt[i]',
    ],
    correctIndex: 3,
    explanation:
      'Iterating w backwards from W down to wt[i] ensures dp[w - wt[i]] still holds the state from item i - 1, preventing multiple uses of item i.',
  },
  {
    id: 'daa-q79',
    number: 79,
    unitId: 'daa-unit-3',
    topicCode: '3.4',
    topicTitle: '0/1 Knapsack Problem (Dynamic Programming)',
    prompt:
      'In a completed 2D DP table for 0/1 Knapsack, how do you determine whether item i was included in the optimal subset at capacity w?',
    options: [
      'Check if dp[i][w] > dp[i][w - 1]',
      'Check if wt[i] divides w evenly',
      'Check if dp[i][w] != dp[i - 1][w]',
      'Check if val[i] > dp[i - 1][w]',
    ],
    correctIndex: 2,
    explanation:
      'If dp[i][w] == dp[i - 1][w], the optimal value was achievable without item i; if they differ, item i must have been selected.',
  },
  {
    id: 'daa-q80',
    number: 80,
    unitId: 'daa-unit-3',
    topicCode: '3.4',
    topicTitle: '0/1 Knapsack Problem (Dynamic Programming)',
    prompt:
      'When item values V_i are small integers (V_max) while knapsack capacity W is huge (e.g., W = 10^9), how can DP solve 0/1 Knapsack efficiently?',
    options: [
      'Divide all weights by W and round to nearest integer',
      'Define state dp[i][v] as minimum weight needed to achieve value v',
      'Use Floyd-Warshall over the item weight graph',
      'Apply greedy value-to-weight ratio sorting directly',
    ],
    correctIndex: 1,
    explanation:
      'Swapping dimensions to track minimum weight for each achievable total value runs in O(n · ΣV_i) time, independent of large capacity W.',
  },

  // Topic 3.5: Matrix-Chain Multiplication & Longest Common Subsequence (LCS)
  {
    id: 'daa-q81',
    number: 81,
    unitId: 'daa-unit-3',
    topicCode: '3.5',
    topicTitle: 'Matrix-Chain Multiplication & Longest Common Subsequence (LCS)',
    prompt:
      'For multiplying a chain of n matrices A₁A₂...Aₙ with dimensions p₀×p₁, p₁×p₂, ..., pₙ₋₁×pₙ, what is the recurrence for minimum scalar multiplications m[i][j] (i < j)?',
    options: [
      'min_(i<k≤j) { m[i][k-1] + m[k][j] + p_(i-1)·p_k·p_(j-1) }',
      'min_(i≤k<j) { m[i][k] + m[k+1][j] + p_(i-1)·p_k·p_j }',
      'max_(i≤k<j) { m[i][k] · m[k+1][j] + p_(i-1)·p_k·p_j }',
      'min_(i≤k<j) { m[i][k] + m[k+1][j] + p_i·p_k·p_j }',
    ],
    correctIndex: 1,
    explanation:
      'Splitting at k produces subproducts of dimensions p_(i-1)×p_k and p_k×p_j, whose multiplication costs p_(i-1)·p_k·p_j scalar operations.',
  },
  {
    id: 'daa-q82',
    number: 82,
    unitId: 'daa-unit-3',
    topicCode: '3.5',
    topicTitle: 'Matrix-Chain Multiplication & Longest Common Subsequence (LCS)',
    prompt:
      'What is the time complexity of the standard DP algorithm for Matrix-Chain Multiplication on n matrices?',
    options: ['Θ(n²)', 'Θ(n² log n)', 'Θ(n³)', 'Θ(2^n)'],
    correctIndex: 2,
    explanation:
      'There are Θ(n²) subproblems m[i][j], and each evaluates up to O(n) split points k, resulting in Θ(n³) time.',
  },
  {
    id: 'daa-q83',
    number: 83,
    unitId: 'daa-unit-3',
    topicCode: '3.5',
    topicTitle: 'Matrix-Chain Multiplication & Longest Common Subsequence (LCS)',
    prompt:
      'In the Longest Common Subsequence (LCS) problem for strings X[1..m] and Y[1..n], what is the DP transition when X[i] != Y[j]?',
    options: [
      'L[i][j] = 0',
      'L[i][j] = L[i-1][j-1]',
      'L[i][j] = max(L[i-1][j], L[i][j-1])',
      'L[i][j] = 1 + min(L[i-1][j], L[i][j-1])',
    ],
    correctIndex: 2,
    explanation:
      'Since X[i] and Y[j] cannot both end the LCS, the optimal LCS length is the better of dropping X[i] or dropping Y[j].',
  },
  {
    id: 'daa-q84',
    number: 84,
    unitId: 'daa-unit-3',
    topicCode: '3.5',
    topicTitle: 'Matrix-Chain Multiplication & Longest Common Subsequence (LCS)',
    prompt: "Find the length of the Longest Common Subsequence between X = 'ABCBDAB' and Y = 'BDCABA'.",
    options: ['5', '6', '3', '4'],
    correctIndex: 3,
    explanation:
      "Common subsequences of maximum length 4 include 'BCBA', 'BCAB', and 'BDAB'; no common subsequence of length 5 exists.",
  },
  {
    id: 'daa-q85',
    number: 85,
    unitId: 'daa-unit-3',
    topicCode: '3.5',
    topicTitle: 'Matrix-Chain Multiplication & Longest Common Subsequence (LCS)',
    prompt:
      "How does Hirschberg's algorithm improve the space complexity of computing the actual LCS string (not just its length) for strings of length m and n?",
    options: [
      'It stores only diagonal entries where X[i] == Y[j]',
      'It uses Rabin-Karp hashing to skip mismatched rows',
      'It reduces space from Θ(mn) to Θ(min(m, n)) using divide-and-conquer',
      'It compresses the DP table into a suffix tree in O(1) space',
    ],
    correctIndex: 2,
    explanation:
      'Hirschberg combines DP space-saving two-row sweeps with divide-and-conquer midpoint splitting to reconstruct the LCS in O(min(m, n)) space.',
  },

  // Topic 3.6: Optimal Binary Search Trees (OBST)
  {
    id: 'daa-q86',
    number: 86,
    unitId: 'daa-unit-3',
    topicCode: '3.6',
    topicTitle: 'Optimal Binary Search Trees (OBST)',
    prompt:
      'In the Optimal Binary Search Tree (OBST) problem with n sorted keys k₁ < k₂ < ... < kₙ, why is placing the highest-probability key at the root NOT always optimal?',
    options: [
      'It can force heavy subtrees deeper, increasing weighted path length',
      'Dummy failure keys cannot attach to internal tree nodes',
      'It may violate the binary search tree ordering property',
      'Balanced height is strictly required before minimizing search cost',
    ],
    correctIndex: 0,
    explanation:
      'Choosing a high-probability key at one extreme can leave all remaining heavy keys in a deep skewed subtree, worsening total expected search cost.',
  },
  {
    id: 'daa-q87',
    number: 87,
    unitId: 'daa-unit-3',
    topicCode: '3.6',
    topicTitle: 'Optimal Binary Search Trees (OBST)',
    prompt:
      'When subtree T[i..j] is made a child of a new root r in OBST, why does the expected search cost increase by w(i, j) = Σ p_t + Σ q_t?',
    options: [
      'Root comparisons require two key evaluations per search step',
      'Every successful and unsuccessful search in T[i..j] increases depth by 1',
      'Dummy leaves double their failure probabilities upon rotation',
      'Subtree weights must be normalized to sum to 1 at each level',
    ],
    correctIndex: 1,
    explanation:
      'Attaching T[i..j] under root r pushes every key and dummy node in T[i..j] one level deeper, adding 1 comparison weighted by its probability.',
  },
  {
    id: 'daa-q88',
    number: 88,
    unitId: 'daa-unit-3',
    topicCode: '3.6',
    topicTitle: 'Optimal Binary Search Trees (OBST)',
    prompt:
      "What is the time complexity of the standard DP algorithm for Optimal Binary Search Trees, and what does Knuth's quadrangle-inequality optimization reduce it to?",
    options: [
      "Standard: Θ(n²), Knuth's optimization: Θ(n log n)",
      "Standard: Θ(n³), Knuth's optimization: Θ(n log² n)",
      "Standard: Θ(2^n), Knuth's optimization: Θ(n³)",
      "Standard: Θ(n³), Knuth's optimization: Θ(n²)",
    ],
    correctIndex: 3,
    explanation:
      'Standard OBST checks all n roots across Θ(n²) subproblems in Θ(n³); Knuth proved root[i][j-1] ≤ root[i][j] ≤ root[i+1][j], collapsing the inner loop to Θ(n²).',
  },
  {
    id: 'daa-q89',
    number: 89,
    unitId: 'daa-unit-3',
    topicCode: '3.6',
    topicTitle: 'Optimal Binary Search Trees (OBST)',
    prompt:
      'For n distinct keys in an Optimal Binary Search Tree, how many dummy external nodes (d₀, d₁, ..., dₙ) represent unsuccessful search intervals?',
    options: ['2n', 'n + 1', 'n - 1', 'n'],
    correctIndex: 1,
    explanation:
      'n sorted keys partition the key space into n + 1 open intervals: (-∞, k₁), (k₁, k₂), ..., (kₙ, +∞).',
  },
  {
    id: 'daa-q90',
    number: 90,
    unitId: 'daa-unit-3',
    topicCode: '3.6',
    topicTitle: 'Optimal Binary Search Trees (OBST)',
    prompt:
      'In OBST, what is the base case cost e[i][i - 1] corresponding to an empty key range containing only dummy leaf d_(i-1) with failure probability q_(i-1)?',
    options: ['1 + q_(i-1)', '0', '∞', 'q_(i-1)'],
    correctIndex: 3,
    explanation:
      "Depending on convention (whether dummy comparison itself counts as 1), in Cormen's formulation depth of d_(i-1) in empty subtree is 0, contributing 0·q_(i-1) + q_(i-1) = q_(i-1) when lifted.",
  },
];
