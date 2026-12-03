import { TopicDefinition } from '../../types/syllabus';

export const UNIT1_TOPICS: TopicDefinition[] = [
  {
    id: 'basic-concepts-notations',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Basic Concepts and Notations',
    shortTitle: 'Basic Concepts & Notations',
    subtopics: ['Data vs Information', 'Abstract Data Types (ADT)', 'Algorithm Properties', 'Asymptotic Idea'],
    learningObjectives: [
      'Distinguish raw data from structured information and Abstract Data Types.',
      'Understand the five essential properties of a valid algorithm.',
      'See how operation counts scale visually as input size n grows.',
    ],
    visualizerKind: 'complexity',
    visualizerPreset: 'growth',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Data Structures are organized ways to store and manage data in memory, while Algorithms are step-by-step recipes that process that data to solve a problem.',
      whyNeedIt:
        'Without choosing the right structure and algorithm, searching a million records or routing packets across the internet would take hours instead of milliseconds.',
      realWorldAnalogy:
        'A dictionary is a sorted data structure; looking up a word by flipping to the middle (instead of reading page 1 to page 1000) is an algorithm.',
      howItWorks: [
        'Raw data (numbers, characters) is grouped into structured fields and records.',
        'An Abstract Data Type (ADT) defines what operations are allowed (e.g., push, pop) without tying you to one implementation.',
        'Algorithms take an input, perform finite unambiguous steps, and produce an output.',
        'We measure efficiency by counting elementary operations as a function of input size n.',
      ],
      algorithmSteps: [
        'Define the problem input and expected output clearly.',
        'Select an ADT that supports the required operations cleanly.',
        'Design finite, deterministic steps that terminate for all valid inputs.',
        'Count comparisons or steps relative to input size n.',
      ],
      cppCode: `#include <iostream>
using namespace std;

// Sum first n natural numbers: O(n) loop vs O(1) formula
int sumLoop(int n) {
    int total = 0;               // 1 assignment
    for (int i = 1; i <= n; i++) // runs n times
        total += i;              // n additions
    return total;
}

int sumFormula(int n) {
    return n * (n + 1) / 2;      // constant operations: O(1)
}

int main() {
    int n = 10;
    cout << "Loop: " << sumLoop(n) << ", Formula: " << sumFormula(n) << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'n = 10',
        output: 'Loop: 55, Formula: 55',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'sumFormula executes constant operations O(1); sumLoop scales linearly O(n) with input n.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Both functions use only a fixed number of scalar variables regardless of n.',
      },
      commonMistakes: [
        'Confusing an Abstract Data Type (interface) with a concrete Data Structure (array vs linked list).',
        'Measuring algorithm speed in seconds on one laptop instead of operation growth with n.',
      ],
      importantObservations: [
        'Every valid algorithm must have Finiteness, Definiteness, Input, Output, and Effectiveness.',
        'Different algorithms for the exact same output can differ dramatically in growth rate.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-1',
          question: 'Why does an algorithm need to be finite and unambiguous?',
          hint: 'Think about what happens if a computer executes an infinite loop or a vague instruction.',
          solution: 'A computer cannot guess intent or finish forever; finite unambiguous steps guarantee termination and repeatability.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-1',
          question: 'Which of the following is NOT one of the five core characteristics of an algorithm?',
          options: ['Finiteness', 'Definiteness', 'Hardware Dependence', 'Effectiveness'],
          correctIndex: 2,
          explanation: 'Algorithms are hardware-independent logical procedures; hardware speed does not define algorithm validity.',
        },
      ],
    },
  },
  {
    id: 'complexity-analysis',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Complexity Analysis & Time-Space Trade-off',
    shortTitle: 'Complexity & Trade-off',
    subtopics: ['Best / Average / Worst Case', 'Time Complexity', 'Space Complexity', 'Time-Space Trade-off'],
    learningObjectives: [
      'Analyze Best, Average, and Worst case behavior for an algorithm.',
      'Understand Auxiliary Space vs Total Space.',
      'See how trading extra memory (e.g., caching/hashing) drastically cuts time.',
    ],
    visualizerKind: 'complexity',
    visualizerPreset: 'tradeoff',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Complexity Analysis quantifies how much time (operations) and memory (space) an algorithm consumes as the input size n increases.',
      whyNeedIt:
        'Sometimes you have tight RAM (embedded systems) and want minimal space; other times you want instant responses and spend extra memory (lookup tables, hash maps).',
      realWorldAnalogy:
        'Keeping a printed index at the back of a textbook uses a few extra pages (Space) so you can find any topic in seconds instead of flipping every chapter (Time).',
      howItWorks: [
        'Best case occurs on the luckiest input (e.g., target is at index 0).',
        'Worst case is the maximum steps for any input of size n (our primary safety guarantee).',
        'Time-Space Trade-off lets us store precomputed values or frequency counts to avoid repeated loops.',
      ],
      algorithmSteps: [
        'Identify the dominant operation (e.g., comparison or array access).',
        'Count total executions for worst, average, and best input arrangements.',
        'Count extra variables, arrays, or recursion stack frames for space complexity.',
        'Evaluate whether extra memory can eliminate nested loops.',
      ],
      cppCode: `#include <iostream>
#include <vector>
using namespace std;

// Trade O(n) extra space to reduce duplicate check from O(n^2) to O(n)
bool hasDuplicateFast(const vector<int>& arr, int maxVal) {
    vector<bool> seen(maxVal + 1, false); // O(maxVal) extra space
    for (int x : arr) {                    // Single O(n) pass
        if (seen[x]) return true;
        seen[x] = true;
    }
    return false;
}

int main() {
    vector<int> nums = {3, 1, 4, 2, 3};
    cout << (hasDuplicateFast(nums, 10) ? "Duplicate" : "Unique") << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'nums = {3, 1, 4, 2, 3}, maxVal = 10',
        output: 'Duplicate',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'A single pass checks and marks each element in O(1) lookup time.',
      },
      spaceComplexity: {
        auxiliary: 'O(maxVal)',
        explanation: 'The seen[] boolean array trades extra memory to avoid a nested O(n^2) loop.',
      },
      commonMistakes: [
        'Forgetting to include the recursion call stack in auxiliary space complexity.',
        'Assuming average case is always simply (best + worst) / 2.',
      ],
      importantObservations: [
        'Worst-case analysis gives an upper guarantee no input can exceed.',
        'Hash tables and memoization are classic time-space trade-offs.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-2',
          question: 'How does Fibonacci with memoization illustrate a time-space trade-off?',
          hint: 'Compare recursive calls without caching vs storing fib[0..n].',
          solution: 'Storing O(n) results in an array turns O(2^n) exponential time into O(n) linear time.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-2',
          question: 'Using a frequency array to count elements in one pass instead of nested loops is an example of:',
          options: ['Space-time trade-off (more space for less time)', 'Increasing worst-case complexity', 'Underflow handling', 'In-place sorting'],
          correctIndex: 0,
          explanation: 'Allocating extra memory for the frequency table cuts time complexity from O(n^2) to O(n).',
        },
      ],
    },
  },
  {
    id: 'asymptotic-notations',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Asymptotic Notations: Big O, Omega & Theta',
    shortTitle: 'Big O, Ω & Θ Notations',
    subtopics: ['Big O (Upper Bound)', 'Omega Ω (Lower Bound)', 'Theta Θ (Tight Bound)', 'Growth Hierarchy'],
    learningObjectives: [
      'Interpret Big O (upper bound), Omega Ω (lower bound), and Theta Θ (tight bound).',
      'Drop constants and lower-order terms accurately.',
      'Compare O(1), O(log n), O(n), O(n log n), O(n²), and O(2ⁿ) in 3D.',
    ],
    visualizerKind: 'complexity',
    visualizerPreset: 'notations',
    estimatedMinutes: 14,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Asymptotic notations describe how an algorithm’s runtime or memory grows for very large inputs n, ignoring machine-specific constants.',
      whyNeedIt:
        'Saying "3n² + 5n + 20 operations" is cluttered; asymptotically, n² dominates as n grows, so we write O(n²).',
      realWorldAnalogy:
        'When estimating travel time across a country, you care whether you are walking, cycling, driving, or flying — not whether tying your shoes took 10 seconds.',
      howItWorks: [
        'Big O: f(n) = O(g(n)) means f(n) <= c * g(n) for all n >= n0 (Upper Bound / ceiling).',
        'Omega (Ω): f(n) = Ω(g(n)) means f(n) >= c * g(n) for all n >= n0 (Lower Bound / floor).',
        'Theta (Θ): f(n) = Θ(g(n)) means f(n) is tightly sandwiched between c1*g(n) and c2*g(n).',
      ],
      algorithmSteps: [
        'Find the expression T(n) for operation count.',
        'Drop constant multipliers (e.g. 5n -> n).',
        'Keep only the fastest-growing term (e.g. n² + n -> n²).',
        'Assign O for upper bound, Ω for lower bound, or Θ when both match.',
      ],
      cppCode: `#include <iostream>
using namespace std;

// T(n) = 1 + n*(n-1)/2 comparisons => Theta(n^2)
void printPairs(int n) {
    for (int i = 0; i < n; i++) {          // Outer loop: n times
        for (int j = i + 1; j < n; j++) {  // Inner loop: ~n/2 avg
            // Constant work per pair
        }
    }
    cout << "Processed " << (n * (n - 1)) / 2 << " pairs\\n";
}

int main() {
    printPairs(6);
    return 0;
}`,
      cppInputOutput: {
        input: 'n = 6',
        output: 'Processed 15 pairs',
      },
      timeComplexity: {
        best: 'Ω(n²)',
        average: 'Θ(n²)',
        worst: 'O(n²)',
        explanation: 'Both nested loops always run for all pairs, making upper and lower bounds tightly Θ(n²).',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Only loop counters i and j are allocated.',
      },
      commonMistakes: [
        'Thinking Big O always means "worst case" — Big O is mathematically an upper bound, which can apply to best, average, or worst case!',
        'Keeping constants like O(2n) instead of simplifying to O(n).',
      ],
      importantObservations: [
        'Order of growth: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).',
        'If an algorithm is Θ(g(n)), it is automatically both O(g(n)) and Ω(g(n)).',
      ],
      practiceQuestions: [
        {
          id: 'p-1-3',
          question: 'Simplify T(n) = 7n³ + 120n² + 5000 into Big O notation.',
          hint: 'Which term dominates when n = 1,000,000?',
          solution: 'O(n³), because n³ outgrows n² and constants as n approaches infinity.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-3',
          question: 'Which notation represents a tight asymptotic bound (both upper and lower)?',
          options: ['Big O (O)', 'Omega (Ω)', 'Theta (Θ)', 'Little o (o)'],
          correctIndex: 2,
          explanation: 'Theta (Θ) bounds f(n) from both above and below within constant factors.',
        },
      ],
    },
  },
  {
    id: 'basic-data-structures',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Basic Data Structures Overview',
    shortTitle: 'Basic Data Structures',
    subtopics: ['Linear vs Non-Linear', 'Static vs Dynamic', 'Primitive vs Composite', 'Choosing the Right Structure'],
    learningObjectives: [
      'Classify data structures into Linear (Arrays, Lists, Stacks, Queues) and Non-Linear (Trees, Graphs).',
      'Compare contiguous vs pointer-linked memory models.',
    ],
    visualizerKind: 'complexity',
    visualizerPreset: 'data-structures',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Data structures are classified as Linear (elements arranged sequentially) or Non-Linear (hierarchical or networked relationships).',
      whyNeedIt:
        'Each problem has a natural shape: playlists are linear, file folders are trees, and road maps are graphs.',
      realWorldAnalogy:
        'A train has cars linked in a line (Linear), whereas an airline route map connects cities in a web (Non-Linear Graph).',
      howItWorks: [
        'Linear structures (Array, Linked List, Stack, Queue) connect elements one after another.',
        'Non-Linear structures (Trees, Heaps, Graphs) allow branching to multiple children or neighbors.',
        'Hash Tables use a mathematical function to jump straight to a bucket in near O(1) time.',
      ],
      algorithmSteps: [
        'Identify the access pattern (index lookup, LIFO, FIFO, hierarchy, or network).',
        'Check whether size is fixed (static array) or grows dynamically (linked list).',
        'Match the structure to the dominant operations.',
      ],
      cppCode: `#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    int staticArr[3] = {10, 20, 30}; // Fixed contiguous memory
    vector<int> dynArr = {10, 20};    // Resizable linear array
    dynArr.push_back(30);

    stack<int> lifo;                  // LIFO adapter
    lifo.push(10);
    lifo.push(20);
    cout << "Array[1]=" << staticArr[1] << ", Stack top=" << lifo.top() << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'staticArr = {10, 20, 30}, stack pushes 10, 20',
        output: 'Array[1]=20, Stack top=20',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(1) – O(n)',
        worst: 'O(n)',
        explanation: 'Depends on the chosen structure: arrays offer O(1) random access while sequential search takes O(n).',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Storing n elements takes space proportional to n plus any pointer overhead.',
      },
      commonMistakes: [
        'Using an array when frequent middle insertions/deletions dominate.',
        'Using a linked list when fast binary search by index is needed.',
      ],
      importantObservations: [
        'Linear does not only mean contiguous — Linked Lists are linear logically even though scattered in memory.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-4',
          question: 'Which data structure best models an Undo button in a text editor?',
          hint: 'Which action gets undone first?',
          solution: 'A Stack (LIFO), because the most recent edit must be reversed first.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-4',
          question: 'Which of the following is a Non-Linear data structure?',
          options: ['Linear Array', 'Queue', 'Binary Search Tree', 'Doubly Linked List'],
          correctIndex: 2,
          explanation: 'A Binary Search Tree organizes elements hierarchically with parent-child branching.',
        },
      ],
    },
  },
  {
    id: 'linear-arrays-memory',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Linear Arrays & Memory Representation',
    shortTitle: 'Linear Arrays & Memory',
    subtopics: ['Contiguous Allocation', 'Index-to-Address Formula', 'Base Address (BA)', 'O(1) Random Access'],
    learningObjectives: [
      'Understand how elements sit side-by-side in RAM.',
      'Calculate the exact byte address using Address(A[i]) = Base + (i - LB) * W.',
    ],
    visualizerKind: 'array',
    visualizerPreset: 'memory',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'A Linear Array is a collection of homogeneous (same-type) elements stored in contiguous (back-to-back) memory locations.',
      whyNeedIt:
        'Because elements sit side-by-side without gaps, the CPU can jump directly to ANY index i in one math calculation — O(1) instant access.',
      realWorldAnalogy:
        'Think of numbered lockers in a hallway: if Locker #0 starts at step 100 and each locker is 4 steps wide, Locker #5 is immediately at step 100 + 5×4 = 120.',
      howItWorks: [
        'The array stores the Base Address (BA) of the first element A[0].',
        'Each element occupies W bytes (e.g., 4 bytes for a 32-bit int).',
        'Address of A[i] = BA + i * W (for 0-based indexing).',
      ],
      algorithmSteps: [
        'Read Base Address BA (e.g., 0x1000) and element size W = 4 bytes.',
        'To access A[i], compute offset = i * W.',
        'Add offset to BA to obtain exact memory address.',
        'Read or write value directly at that address.',
      ],
      cppCode: `#include <iostream>
using namespace std;

int main() {
    int arr[5] = {14, 27, 35, 42, 58};
    // Address(arr[i]) = Base + i * sizeof(int)
    for (int i = 0; i < 5; i++) {
        cout << "arr[" << i << "] = " << arr[i]
             << " @ " << &arr[i] << endl;
    }
    return 0;
}`,
      cppInputOutput: {
        input: 'arr = {14, 27, 35, 42, 58}',
        output: 'arr[0]=14 @ 0x1000, arr[1]=27 @ 0x1004, ...',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(1)',
        worst: 'O(1)',
        explanation: 'Direct address arithmetic takes constant time regardless of array size.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'No extra memory needed beyond the contiguous array block itself.',
      },
      commonMistakes: [
        'Accessing index n in an n-element array (valid indices are 0 to n-1).',
        'Assuming arrays can grow in place when adjacent RAM may be occupied.',
      ],
      importantObservations: [
        'Byte addresses increase by sizeof(element) — 4 bytes per int — at every step.',
        'Contiguous memory makes arrays extremely CPU cache-friendly.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-5',
          question: 'If Base Address is 2000 and each integer takes 4 bytes, what is the address of arr[6]?',
          hint: 'Use BA + i * W.',
          solution: '2000 + 6 * 4 = 2024.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-5',
          question: 'If int arr[10] starts at address 1000 (4 bytes per int), where is arr[4] stored?',
          options: ['1004', '1012', '1016', '1020'],
          correctIndex: 2,
          explanation: 'Address = 1000 + 4 * 4 = 1016.',
        },
      ],
    },
  },
  {
    id: 'array-traversal',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Array Traversal',
    shortTitle: 'Array Traversal',
    subtopics: ['Sequential Visit', 'Bounds Checking', 'Aggregations (Sum/Max)'],
    learningObjectives: [
      'Visit every element of an array sequentially from index 0 to n-1.',
      'Track loop index i and accumulate results step by step.',
    ],
    visualizerKind: 'array',
    visualizerPreset: 'traversal',
    estimatedMinutes: 8,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Array Traversal means visiting every element of a linear array exactly once in sequential order to read, display, or process it.',
      whyNeedIt:
        'Almost every array problem — printing elements, computing an average, or finding the maximum — begins with a traversal.',
      realWorldAnalogy:
        'A teacher calling attendance down the class register from roll number 1 to the last student.',
      howItWorks: [
        'Initialize index counter i = 0.',
        'While i < n, process arr[i] (e.g., add to sum or print).',
        'Increment i by 1 until i reaches n.',
      ],
      algorithmSteps: [
        'Set i = 0, sum = 0.',
        'Repeat while i < n:',
        '  Read arr[i] and update sum = sum + arr[i].',
        '  Increment i = i + 1.',
        'Return sum.',
      ],
      cppCode: `#include <iostream>
using namespace std;

int traverseAndSum(int arr[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum += arr[i];
        cout << "Visited index " << i << ": " << arr[i] << endl;
    }
    return sum;
}

int main() {
    int arr[] = {12, 25, 8, 41, 19};
    cout << "Total = " << traverseAndSum(arr, 5) << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'arr = {12, 25, 8, 41, 19}',
        output: 'Total = 105',
      },
      timeComplexity: {
        best: 'O(n)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Every one of the n elements is visited once.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Only index i and accumulator sum are stored.',
      },
      commonMistakes: [
        'Using i <= n instead of i < n, causing an out-of-bounds read.',
      ],
      importantObservations: [
        'Linear traversal runs in Θ(n) time and visits elements in cache-sequential order.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-6',
          question: 'How would you modify traversal to find the maximum value?',
          hint: 'Keep a variable maxVal initialized to arr[0].',
          solution: 'Initialize maxVal = arr[0] and update maxVal = max(maxVal, arr[i]) inside the loop.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-6',
          question: 'What is the time complexity of traversing an array of n elements?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          correctIndex: 2,
          explanation: 'Each of the n elements must be visited once, requiring n steps.',
        },
      ],
    },
  },
  {
    id: 'array-insertion',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Array Insertion',
    shortTitle: 'Array Insertion',
    subtopics: ['Insert at End', 'Insert at Index k', 'Right Shifting Elements', 'Overflow Check'],
    learningObjectives: [
      'Understand why inserting at index k requires shifting elements right.',
      'Recognize why shifting starts from the end (n-1 down to k) to avoid overwriting data.',
    ],
    visualizerKind: 'array',
    visualizerPreset: 'insertion',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Array Insertion adds a new element at a given index k while preserving the order of existing elements.',
      whyNeedIt:
        'Inserting into a leaderboard, timetable, or sorted list requires making room inside contiguous memory.',
      realWorldAnalogy:
        'To squeeze a new book onto a packed shelf at slot 2, you must slide books 4, 3, and 2 one spot to the right first.',
      howItWorks: [
        'Check that current size n < capacity (otherwise Overflow!).',
        'Shift elements from index n-1 down to k one step to the right: arr[i+1] = arr[i].',
        'Write the new value into arr[k] and increment n.',
      ],
      algorithmSteps: [
        'Check if n >= capacity; if so, report Overflow and stop.',
        'Loop i from n - 1 down to pos:',
        '  Move arr[i + 1] = arr[i].',
        'Assign arr[pos] = value.',
        'Increment n = n + 1.',
      ],
      cppCode: `#include <iostream>
using namespace std;

bool insertAt(int arr[], int& n, int cap, int pos, int val) {
    if (n >= cap || pos < 0 || pos > n) return false;
    for (int i = n - 1; i >= pos; i--) {
        arr[i + 1] = arr[i]; // Shift right to avoid overwriting
    }
    arr[pos] = val;
    n++;
    return true;
}

int main() {
    int arr[10] = {10, 20, 30, 40};
    int n = 4;
    insertAt(arr, n, 10, 2, 99);
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
      cppInputOutput: {
        input: 'arr = {10, 20, 30, 40}, pos = 2, val = 99',
        output: '10 20 99 30 40',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Best case is inserting at the end (0 shifts); worst case is inserting at index 0 (n shifts).',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Shifting happens in-place inside the preallocated array.',
      },
      commonMistakes: [
        'Shifting left-to-right (from pos up to n-1), which overwrites every subsequent element with arr[pos]!',
        'Forgetting to check for array capacity overflow.',
      ],
      importantObservations: [
        'Always shift backward from n-1 down to pos when inserting.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-7',
          question: 'How many shifts are needed to insert at index 0 of an array of 8 elements?',
          hint: 'Every existing element moves right by 1.',
          solution: '8 shifts (indices 7 down to 0).',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-7',
          question: 'Why must elements be shifted from right to left (n-1 down to pos) during array insertion?',
          options: [
            'To make the array sorted',
            'To prevent overwriting values that have not been moved yet',
            'To reduce space complexity',
            'C++ forbids forward loops',
          ],
          correctIndex: 1,
          explanation: 'Moving arr[pos] into arr[pos+1] first would destroy the old value at arr[pos+1].',
        },
      ],
    },
  },
  {
    id: 'array-deletion',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Array Deletion',
    shortTitle: 'Array Deletion',
    subtopics: ['Delete at Index k', 'Left Shifting Elements', 'Underflow Check'],
    learningObjectives: [
      'Remove an element at index k and close the gap by shifting left.',
      'Understand why left shifting runs forward from k to n-2.',
    ],
    visualizerKind: 'array',
    visualizerPreset: 'deletion',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Array Deletion removes an element at a specific index k and shifts all subsequent elements one slot left so the array stays contiguous.',
      whyNeedIt:
        'Deleting an item from a cart or removing an expired record must leave no empty holes in an array.',
      realWorldAnalogy:
        'When a person leaves the middle of a movie queue, everyone behind them steps one pace forward.',
      howItWorks: [
        'Check that n > 0 and 0 <= pos < n.',
        'Save arr[pos] if needed.',
        'Shift elements forward: for i from pos to n-2, set arr[i] = arr[i+1].',
        'Decrement logical size n = n - 1.',
      ],
      algorithmSteps: [
        'Verify array is non-empty (underflow check) and pos is valid.',
        'Loop i from pos up to n - 2:',
        '  Copy arr[i] = arr[i + 1].',
        'Decrement n = n - 1.',
      ],
      cppCode: `#include <iostream>
using namespace std;

bool deleteAt(int arr[], int& n, int pos) {
    if (n <= 0 || pos < 0 || pos >= n) return false;
    for (int i = pos; i < n - 1; i++) {
        arr[i] = arr[i + 1]; // Shift left to fill gap
    }
    n--;
    return true;
}

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    deleteAt(arr, n, 1);
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
      cppInputOutput: {
        input: 'arr = {10, 20, 30, 40, 50}, pos = 1',
        output: '10 30 40 50',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Deleting the last element needs 0 shifts O(1); deleting index 0 shifts n-1 elements O(n).',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Done completely in-place.',
      },
      commonMistakes: [
        'Looping up to i < n instead of i < n - 1, reading garbage memory at arr[n].',
      ],
      importantObservations: [
        'Deletion shifts left-to-right; insertion shifts right-to-left.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-8',
          question: 'What is the time complexity of deleting the last element of an array?',
          hint: 'How many elements sit after index n-1?',
          solution: 'O(1), because simply decrementing n requires zero shifts.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-8',
          question: 'How many element shifts occur when deleting index 0 from an array of size n?',
          options: ['0', '1', 'n - 1', 'n + 1'],
          correctIndex: 2,
          explanation: 'All remaining n - 1 elements shift one position left.',
        },
      ],
    },
  },
  {
    id: 'array-merging',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Merging Two Sorted Arrays',
    shortTitle: 'Merging Arrays',
    subtopics: ['Two-Pointer Technique', 'Sorted Merge', 'Remaining Tail Copy'],
    learningObjectives: [
      'Combine two sorted arrays into one sorted array in linear O(n + m) time.',
      'Trace pointers i, j, and k accurately.',
    ],
    visualizerKind: 'array',
    visualizerPreset: 'merging',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Merging combines two already-sorted arrays A (size n) and B (size m) into a single sorted array C (size n + m) in one linear pass.',
      whyNeedIt:
        'Merging is the core building block of Merge Sort and external database joins.',
      realWorldAnalogy:
        'Two lines of students already sorted by height step into one combined line: always pick the shorter student at the front of either line.',
      howItWorks: [
        'Maintain pointer i for A, j for B, and k for output C.',
        'Compare A[i] and B[j]; copy the smaller one into C[k] and advance that pointer.',
        'Once one array finishes, copy any leftover elements from the other array.',
      ],
      algorithmSteps: [
        'Initialize i = 0, j = 0, k = 0.',
        'While i < n and j < m: pick min(A[i], B[j]) into C[k++].',
        'Copy remaining elements from A (if i < n).',
        'Copy remaining elements from B (if j < m).',
      ],
      cppCode: `#include <iostream>
#include <vector>
using namespace std;

vector<int> mergeSorted(const vector<int>& A, const vector<int>& B) {
    vector<int> C;
    int i = 0, j = 0;
    while (i < (int)A.size() && j < (int)B.size()) {
        if (A[i] <= B[j]) C.push_back(A[i++]);
        else C.push_back(B[j++]);
    }
    while (i < (int)A.size()) C.push_back(A[i++]);
    while (j < (int)B.size()) C.push_back(B[j++]);
    return C;
}

int main() {
    auto res = mergeSorted({5, 14, 28}, {9, 18, 35});
    for (int x : res) cout << x << " ";
    return 0;
}`,
      cppInputOutput: {
        input: 'A = {5, 14, 28}, B = {9, 18, 35}',
        output: '5 9 14 18 28 35',
      },
      timeComplexity: {
        best: 'O(n + m)',
        average: 'O(n + m)',
        worst: 'O(n + m)',
        explanation: 'Every element in A and B is moved into C exactly once.',
      },
      spaceComplexity: {
        auxiliary: 'O(n + m)',
        explanation: 'A new output array C of size n + m holds the merged result.',
      },
      commonMistakes: [
        'Forgetting the two cleanup while-loops after the main comparison loop ends.',
      ],
      importantObservations: [
        'Using <= instead of < preserves stability (elements from A stay before equal elements from B).',
      ],
      practiceQuestions: [
        {
          id: 'p-1-9',
          question: 'Why is merging two sorted arrays faster than concatenating and sorting?',
          hint: 'Compare O(n+m) against O((n+m) log(n+m)).',
          solution: 'Exploiting pre-sorted order avoids re-comparing elements within the same array, saving the log factor.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-9',
          question: 'What is the time complexity of merging two sorted arrays of sizes n and m?',
          options: ['O(n * m)', 'O(n + m)', 'O(log(n + m))', 'O(n²)'],
          correctIndex: 1,
          explanation: 'Each element from both arrays is inspected and placed once: O(n + m).',
        },
      ],
    },
  },
  {
    id: 'array-complexity',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Arrays Complexity Analysis',
    shortTitle: 'Array Complexity Analysis',
    subtopics: ['Access O(1)', 'Insert/Delete O(n)', 'Search O(n) vs O(log n)', 'Memory Overhead'],
    learningObjectives: [
      'Compare time complexities of all fundamental array operations.',
      'Understand when arrays excel vs when linked structures win.',
    ],
    visualizerKind: 'complexity',
    visualizerPreset: 'growth',
    estimatedMinutes: 8,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'A unified summary of how fast every array operation runs and why contiguous layout creates both O(1) reads and O(n) shifts.',
      whyNeedIt:
        'Knowing these exact costs helps you pick arrays vs linked lists vs hash tables in coding interviews and real systems.',
      realWorldAnalogy:
        'Reserved theater seats let you walk straight to Seat 42 in O(1), but squeezing a new chair into Row 1 forces everyone down the row to move O(n).',
      howItWorks: [
        'Read/Write by index: O(1) via Base + index * width.',
        'Insert/Delete at end (with spare capacity): O(1).',
        'Insert/Delete at beginning or middle: O(n) due to shifting.',
        'Search: O(n) unsorted, O(log n) if sorted (Binary Search).',
      ],
      algorithmSteps: [
        'Evaluate frequency of reads vs middle insertions.',
        'Check whether the array stays sorted.',
        'Account for fixed capacity resizing cost if dynamic.',
      ],
      cppCode: `#include <iostream>
using namespace std;

int main() {
    int a[5] = {10, 20, 30, 40, 50};
    // O(1) Random Access
    cout << "a[3] = " << a[3] << endl;
    // O(1) Update
    a[3] = 99;
    cout << "Updated a[3] = " << a[3] << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'a = {10, 20, 30, 40, 50}',
        output: 'a[3] = 40, Updated a[3] = 99',
      },
      timeComplexity: {
        best: 'O(1) access',
        average: 'O(n) insert/delete',
        worst: 'O(n) shift / search',
        explanation: 'Indexing is O(1); shifting elements for arbitrary insert/delete is O(n).',
      },
      spaceComplexity: {
        auxiliary: 'O(1) extra (O(n) total)',
        explanation: 'Zero pointer overhead per element, unlike linked lists.',
      },
      commonMistakes: [
        'Assuming array insertion is always O(1) — only appending at the end is O(1).',
      ],
      importantObservations: [
        'Arrays have zero per-element pointer overhead, saving memory compared to linked lists.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-10',
          question: 'When should you prefer an array over a linked list?',
          hint: 'Think about random indexing and cache locality.',
          solution: 'Whenever you need fast index lookups and infrequent middle insertions/deletions.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-10',
          question: 'Which operation on an unsorted linear array is O(1) in the worst case?',
          options: ['Searching for a value', 'Inserting at index 0', 'Accessing arr[k]', 'Deleting index 0'],
          correctIndex: 2,
          explanation: 'Accessing arr[k] computes Base + k * width directly in constant time.',
        },
      ],
    },
  },
  {
    id: 'bubble-sort',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Bubble Sort',
    shortTitle: 'Bubble Sort',
    subtopics: ['Adjacent Comparison', 'Swapping', 'Pass-by-Pass Bubbling', 'Early Exit Optimization'],
    learningObjectives: [
      'Watch larger values "bubble" to the right end on each pass.',
      'Understand the swapped flag optimization for already-sorted arrays.',
    ],
    visualizerKind: 'sorting',
    visualizerPreset: 'bubble',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Bubble Sort repeatedly steps through the array, compares adjacent elements, and swaps them if they are in the wrong order.',
      whyNeedIt:
        'It is the clearest introductory sorting algorithm to build intuition about passes, swaps, invariants, and early termination.',
      realWorldAnalogy:
        'Air bubbles rising to the surface of water — after every pass, the largest remaining number rises to its final position at the end.',
      howItWorks: [
        'Pass i compares adjacent pairs j and j+1 from 0 up to n - i - 2.',
        'If arr[j] > arr[j+1], swap them.',
        'After pass i, the last i+1 elements are guaranteed sorted.',
        'If zero swaps occur in a pass, the array is sorted — stop early!',
      ],
      algorithmSteps: [
        'For i = 0 to n - 2:',
        '  Set swapped = false.',
        '  For j = 0 to n - i - 2:',
        '    If arr[j] > arr[j+1], swap them and set swapped = true.',
        '  If !swapped, break early.',
      ],
      cppCode: `#include <iostream>
#include <utility>
using namespace std;

void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    int arr[] = {38, 12, 45, 19, 7};
    bubbleSort(arr, 5);
    for (int x : arr) cout << x << " ";
    return 0;
}`,
      cppInputOutput: {
        input: 'arr = {38, 12, 45, 19, 7}',
        output: '7 12 19 38 45',
      },
      timeComplexity: {
        best: 'O(n)',
        average: 'O(n²)',
        worst: 'O(n²)',
        explanation: 'With the swapped flag, an already sorted array finishes in 1 pass O(n); reverse-sorted takes n(n-1)/2 swaps.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'In-place algorithm using only loop counters and a boolean flag.',
      },
      commonMistakes: [
        'Forgetting "- i" in the inner loop bound, re-checking already sorted tail elements.',
        'Omitting the swapped flag, forcing O(n²) even on sorted inputs.',
      ],
      importantObservations: [
        'Bubble Sort is a stable, in-place comparison sort.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-11',
          question: 'How many comparisons does optimized Bubble Sort make on {1, 2, 3, 4, 5}?',
          hint: 'Count the first pass before swapped == false breaks the loop.',
          solution: '4 comparisons in the first pass, then it terminates immediately.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-11',
          question: 'What is the best-case time complexity of Bubble Sort with early-exit optimization?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          correctIndex: 2,
          explanation: 'One pass of n - 1 comparisons detects zero swaps and exits in O(n).',
        },
      ],
    },
  },
  {
    id: 'insertion-sort',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Insertion Sort',
    shortTitle: 'Insertion Sort',
    subtopics: ['Sorted Prefix', 'Key Extraction', 'Shifting & Placing'],
    learningObjectives: [
      'Build a sorted left portion one element at a time.',
      'See why Insertion Sort excels on small or nearly-sorted arrays.',
    ],
    visualizerKind: 'sorting',
    visualizerPreset: 'insertion',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Insertion Sort builds the final sorted array one item at a time by taking each element (key) and inserting it into its correct position among the already-sorted left side.',
      whyNeedIt:
        'It is super fast on nearly-sorted data and small subarrays (so fast that TimSort and std::sort fall back to Insertion Sort for small chunks!).',
      realWorldAnalogy:
        'Sorting playing cards in your hand: you pick up one card at a time and slide larger cards right to slot it into order.',
      howItWorks: [
        'Treat arr[0] as already sorted.',
        'Pick key = arr[i] for i = 1..n-1.',
        'Shift elements in arr[0..i-1] that are greater than key one step right.',
        'Drop key into the opened slot arr[j + 1].',
      ],
      algorithmSteps: [
        'For i = 1 to n - 1:',
        '  key = arr[i], j = i - 1.',
        '  While j >= 0 and arr[j] > key:',
        '    arr[j + 1] = arr[j]; j = j - 1.',
        '  arr[j + 1] = key.',
      ],
      cppCode: `#include <iostream>
using namespace std;

void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main() {
    int arr[] = {29, 10, 14, 37, 13};
    insertionSort(arr, 5);
    for (int x : arr) cout << x << " ";
    return 0;
}`,
      cppInputOutput: {
        input: 'arr = {29, 10, 14, 37, 13}',
        output: '10 13 14 29 37',
      },
      timeComplexity: {
        best: 'O(n)',
        average: 'O(n²)',
        worst: 'O(n²)',
        explanation: 'Best case happens when already sorted (inner while never shifts); worst case is reverse-sorted.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Sorts completely in-place using only key and j.',
      },
      commonMistakes: [
        'Writing arr[j] >= key instead of arr[j] > key, which breaks stability.',
      ],
      importantObservations: [
        'Insertion Sort is adaptive (faster when input is nearly sorted) and stable.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-12',
          question: 'Why does Insertion Sort perform better than Selection Sort on nearly-sorted arrays?',
          hint: 'Check the inner loop condition.',
          solution: 'Insertion Sort stops shifting as soon as arr[j] <= key (O(n) best case), whereas Selection Sort always scans the entire remaining suffix.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-12',
          question: 'Which sorting algorithm is naturally adaptive and runs in O(n) on an already sorted array without an extra flag?',
          options: ['Selection Sort', 'Insertion Sort', 'Merge Sort', 'Heap Sort'],
          correctIndex: 1,
          explanation: 'In Insertion Sort, the while condition arr[j] > key fails immediately on every element when sorted.',
        },
      ],
    },
  },
  {
    id: 'selection-sort',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Selection Sort',
    shortTitle: 'Selection Sort',
    subtopics: ['Minimum Selection', 'Swapping Once Per Pass', 'Minimal Writes'],
    learningObjectives: [
      'Find the minimum element in the unsorted suffix and place it at index i.',
      'See why Selection Sort makes at most n-1 swaps.',
    ],
    visualizerKind: 'sorting',
    visualizerPreset: 'selection',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Selection Sort divides the array into a sorted left region and an unsorted right region, repeatedly selecting the smallest unsorted element and swapping it to the front.',
      whyNeedIt:
        'When memory writes are expensive (e.g., EEPROM/Flash), Selection Sort shines because it performs at most n - 1 swaps total.',
      realWorldAnalogy:
        'Finding the shortest person in a group and asking them to stand at spot #1, then finding the next shortest for spot #2.',
      howItWorks: [
        'For i from 0 to n - 2, assume minIdx = i.',
        'Scan j from i + 1 to n - 1 to find the true minimum index.',
        'Swap arr[i] and arr[minIdx] once per pass.',
      ],
      algorithmSteps: [
        'For i = 0 to n - 2:',
        '  minIdx = i.',
        '  For j = i + 1 to n - 1:',
        '    If arr[j] < arr[minIdx], set minIdx = j.',
        '  If minIdx != i, swap arr[i] and arr[minIdx].',
      ],
      cppCode: `#include <iostream>
#include <utility>
using namespace std;

void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx])
                minIdx = j;
        }
        if (minIdx != i)
            swap(arr[i], arr[minIdx]);
    }
}

int main() {
    int arr[] = {64, 25, 12, 22, 11};
    selectionSort(arr, 5);
    for (int x : arr) cout << x << " ";
    return 0;
}`,
      cppInputOutput: {
        input: 'arr = {64, 25, 12, 22, 11}',
        output: '11 12 22 25 64',
      },
      timeComplexity: {
        best: 'O(n²)',
        average: 'O(n²)',
        worst: 'O(n²)',
        explanation: 'Always makes n(n-1)/2 comparisons even if the array is already sorted.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'In-place algorithm with only constant pointer variables.',
      },
      commonMistakes: [
        'Swapping inside the inner j-loop instead of once after finding minIdx.',
      ],
      importantObservations: [
        'Standard Selection Sort is NOT stable because long-distance swaps can reorder equal elements.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-13',
          question: 'What is the maximum number of swaps Selection Sort makes on an array of 100 elements?',
          hint: 'One swap per outer loop iteration.',
          solution: '99 swaps (n - 1).',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-13',
          question: 'Which statement is true about Selection Sort?',
          options: [
            'Best-case time complexity is O(n)',
            'It performs at most O(n) swaps',
            'It requires O(n) auxiliary space',
            'It is always stable',
          ],
          correctIndex: 1,
          explanation: 'Selection Sort makes at most n - 1 swaps regardless of input order.',
        },
      ],
    },
  },
  {
    id: 'linear-search',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Linear Search',
    shortTitle: 'Linear Search',
    subtopics: ['Sequential Scan', 'Unsorted Data Support', 'Early Match Return'],
    learningObjectives: [
      'Trace sequential comparisons from index 0 until target is found or array ends.',
      'Understand why Linear Search works on unsorted arrays.',
    ],
    visualizerKind: 'searching',
    visualizerPreset: 'linear',
    estimatedMinutes: 8,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Linear Search checks each element of an array one by one from left to right until the target is found or the end is reached.',
      whyNeedIt:
        'When data is unsorted or stored in a linked list without random access, Linear Search is the simplest reliable way to search.',
      realWorldAnalogy:
        'Looking for a specific key on a keyring by testing keys one after another.',
      howItWorks: [
        'Start at i = 0.',
        'Compare arr[i] with target.',
        'If equal, return i immediately; otherwise advance i.',
        'If i reaches n without a match, return -1.',
      ],
      algorithmSteps: [
        'For i = 0 to n - 1:',
        '  If arr[i] == target, return i.',
        'Return -1 (not found).',
      ],
      cppCode: `#include <iostream>
using namespace std;

int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target)
            return i;
    }
    return -1;
}

int main() {
    int arr[] = {18, 7, 42, 15, 29};
    cout << "Found at index: " << linearSearch(arr, 5, 15) << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'arr = {18, 7, 42, 15, 29}, target = 15',
        output: 'Found at index: 3',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Best case finds target at index 0; worst case checks all n elements.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Uses only a single loop variable.',
      },
      commonMistakes: [
        'Returning "not found" inside the else branch of the first iteration instead of waiting until the loop ends.',
      ],
      importantObservations: [
        'Does NOT require the array to be sorted.',
      ],
      practiceQuestions: [
        {
          id: 'p-1-14',
          question: 'How many comparisons does Linear Search take on average for n elements (assuming equal likelihood)?',
          hint: 'Average of 1, 2, ..., n.',
          solution: '(n + 1) / 2 comparisons, which is O(n).',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-14',
          question: 'When is Linear Search preferred over Binary Search?',
          options: [
            'When the array has 10 million sorted items',
            'When the array is unsorted and searched only once',
            'When O(log n) worst case is mandatory',
            'Never',
          ],
          correctIndex: 1,
          explanation: 'Sorting an unsorted array costs O(n log n), so a one-time search is faster linearly in O(n).',
        },
      ],
    },
  },
  {
    id: 'binary-search',
    unitId: 'unit-1',
    unitNumber: 1,
    title: 'Binary Search & Linear vs Binary Comparison',
    shortTitle: 'Binary Search',
    subtopics: ['Sorted Prerequisite', 'low / mid / high Pointers', 'Halving Search Space', 'Linear vs Binary Comparison'],
    learningObjectives: [
      'Halve the search interval on every comparison using low, mid, and high.',
      'Compare Linear Search vs Binary Search step counts visually.',
    ],
    visualizerKind: 'searching',
    visualizerPreset: 'compare',
    estimatedMinutes: 14,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Binary Search finds a target inside a SORTED array by repeatedly checking the middle element and discarding half of the remaining elements.',
      whyNeedIt:
        'Searching 1,000,000 items linearly takes up to 1,000,000 steps; Binary Search needs at most 20 steps!',
      realWorldAnalogy:
        'Guessing a number between 1 and 100 when told "higher" or "lower" — you always guess 50 first to cut the possibilities in half.',
      howItWorks: [
        'Set low = 0, high = n - 1.',
        'Compute mid = low + (high - low) / 2.',
        'If arr[mid] == target, return mid.',
        'If arr[mid] < target, discard left half (low = mid + 1); else discard right half (high = mid - 1).',
      ],
      algorithmSteps: [
        'Initialize low = 0, high = n - 1.',
        'While low <= high:',
        '  mid = low + (high - low) / 2.',
        '  If arr[mid] == target, return mid.',
        '  If arr[mid] < target, low = mid + 1; else high = mid - 1.',
        'Return -1 if loop exits.',
      ],
      cppCode: `#include <iostream>
using namespace std;

int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    int arr[] = {5, 12, 19, 27, 34, 48, 63, 79};
    cout << "Found at index: " << binarySearch(arr, 8, 48) << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'arr = {5, 12, 19, 27, 34, 48, 63, 79}, target = 48',
        output: 'Found at index: 5',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(log n)',
        worst: 'O(log n)',
        explanation: 'Search space halves every step: n -> n/2 -> n/4 -> ... -> 1 takes log₂(n) steps.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Iterative version uses only three integer pointers (low, mid, high).',
      },
      commonMistakes: [
        'Running Binary Search on an unsorted array (produces wrong results!).',
        'Writing (low + high) / 2 instead of low + (high - low) / 2, which can overflow 32-bit ints for huge arrays.',
      ],
      importantObservations: [
        'Use the comparison toggle in the 3D scene to race Linear Search against Binary Search side-by-side!',
      ],
      practiceQuestions: [
        {
          id: 'p-1-15',
          question: 'At most how many comparisons does Binary Search need for 1,024 sorted elements?',
          hint: 'Compute log₂(1024) + 1.',
          solution: '11 comparisons (since 2^10 = 1024).',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-15',
          question: 'Why do we write mid = low + (high - low) / 2 instead of (low + high) / 2?',
          options: [
            'It is faster to divide',
            'It prevents integer overflow when low + high exceeds INT_MAX',
            'It works on unsorted arrays',
            'It avoids rounding',
          ],
          correctIndex: 1,
          explanation: 'Adding two large indices could overflow a 32-bit signed integer; subtracting first stays within range.',
        },
      ],
    },
  },
];
