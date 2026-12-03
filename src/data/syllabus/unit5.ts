import { TopicDefinition } from '../../types/syllabus';

export const UNIT5_TOPICS: TopicDefinition[] = [
  {
    id: 'heap-intro',
    unitId: 'unit-5',
    unitNumber: 5,
    title: 'Heaps Introduction: Max Heap & Min Heap',
    shortTitle: 'Heaps Intro (Max & Min)',
    subtopics: ['Complete Binary Tree Shape', 'Heap Order Property', 'Synchronized Tree & Array View'],
    learningObjectives: [
      'Understand the two rules of a Binary Heap: Structural (Complete Tree) + Order (Max/Min).',
      'See every node simultaneously in 3D Tree view and Array index view.',
    ],
    visualizerKind: 'heap',
    visualizerPreset: 'intro',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'A Binary Heap is a Complete Binary Tree stored in an array where every parent is either >= its children (Max Heap) or <= its children (Min Heap).',
      whyNeedIt:
        'Heaps deliver O(1) access to the largest/smallest element and O(log n) insertion/deletion — making them the backbone of Priority Queues and HeapSort.',
      realWorldAnalogy:
        'A corporate org chart where every manager earns at least as much as every person reporting under them (Max Heap).',
      howItWorks: [
        'Shape invariant: Complete Binary Tree filled left-to-right.',
        'Max Heap invariant: A[parent(i)] >= A[i].',
        'Min Heap invariant: A[parent(i)] <= A[i].',
        'Array mapping: Left = 2i + 1, Right = 2i + 2, Parent = (i - 1) / 2.',
      ],
      algorithmSteps: [
        'Store root at index 0.',
        'Verify parent >= children (Max) or <= children (Min).',
        'Read maximum/minimum in O(1) from index 0.',
      ],
      cppCode: `#include <iostream>
#include <vector>
using namespace std;

bool isMaxHeap(const vector<int>& h) {
    int n = h.size();
    for (int i = 0; i <= (n - 2) / 2; i++) {
        if (2 * i + 1 < n && h[i] < h[2 * i + 1]) return false;
        if (2 * i + 2 < n && h[i] < h[2 * i + 2]) return false;
    }
    return true;
}

int main() {
    vector<int> h = {90, 75, 80, 40, 50, 60};
    cout << "isMaxHeap: " << (isMaxHeap(h) ? "true" : "false") << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'h = {90, 75, 80, 40, 50, 60}',
        output: 'isMaxHeap: true',
      },
      timeComplexity: {
        best: 'O(1) peek root',
        average: 'O(n) build heap',
        worst: 'O(n) build heap',
        explanation: 'Finding the max/min takes O(1) at index 0; Floyd’s bottom-up heapify builds a heap in O(n).',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Stored directly inside a compact array with zero pointers.',
      },
      commonMistakes: [
        'Assuming a Max Heap is fully sorted like a BST — siblings have no left-vs-right ordering rule!',
      ],
      importantObservations: [
        'Toggle between Max Heap and Min Heap directly inside the 3D scene!',
      ],
      practiceQuestions: [
        {
          id: 'p-5-1',
          question: 'Where can the smallest element sit in a Max Heap?',
          hint: 'Can it have children smaller than it?',
          solution: 'At one of the leaf nodes (indices n/2 to n-1).',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-1',
          question: 'Which two properties define a Binary Max Heap?',
          options: [
            'BST ordering and AVL balance',
            'Complete Binary Tree shape and parent >= children',
            'Full Binary Tree and sorted leaves',
            'Linked representation and parent <= children',
          ],
          correctIndex: 1,
          explanation: 'A Max Heap must be structurally complete and satisfy parent >= children at every node.',
        },
      ],
    },
  },
  {
    id: 'heap-insertion',
    unitId: 'unit-5',
    unitNumber: 5,
    title: 'Heap Insertion (Heapify-Up)',
    shortTitle: 'Heap Insertion',
    subtopics: ['Append at End', 'Bubble / Sift-Up', 'Restoring Heap Property'],
    learningObjectives: [
      'Insert a value at the next complete-tree leaf and sift it upward.',
      'Enter custom numbers and watch Heapify-Up swaps in both Tree and Array.',
    ],
    visualizerKind: 'heap',
    visualizerPreset: 'insert',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Heap Insertion appends the new value to the end of the array (keeping the Complete Tree shape) and swaps it upward with its parent (Heapify-Up) until the heap property holds.',
      whyNeedIt:
        'Adds new tasks or priorities dynamically in O(log n) worst-case time.',
      realWorldAnalogy:
        'A talented new hire joins at the bottom of the org chart and gets promoted up level-by-level until their boss outranks them.',
      howItWorks: [
        'Push new key at index i = n.',
        'While i > 0 and heap[i] violates order with heap[parent(i)]:',
        '  Swap heap[i] and heap[parent(i)]; set i = parent(i).',
      ],
      algorithmSteps: [
        'Append val to the end of the heap array.',
        'Set i = size - 1.',
        'Compare with parent p = (i - 1) / 2.',
        'Swap upward while order is violated.',
      ],
      cppCode: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void insertMaxHeap(vector<int>& h, int val) {
    h.push_back(val);
    int i = (int)h.size() - 1;
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (h[i] > h[parent]) {
            swap(h[i], h[parent]);
            i = parent;
        } else break;
    }
}

int main() {
    vector<int> h = {90, 75, 80, 40};
    insertMaxHeap(h, 95);
    for (int x : h) cout << x << " ";
    cout << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Heap {90, 75, 80, 40}, insert 95',
        output: '95 bubbles to root: {95, 90, 80, 40, 75}',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(log n)',
        worst: 'O(log n)',
        explanation: 'At most height log₂(n) swaps occur along one leaf-to-root path.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'In-place index bubbling.',
      },
      commonMistakes: [
        'Stopping only after 1 swap instead of looping all the way up until the root or a valid parent.',
      ],
      importantObservations: [
        'Inserting at the end preserves completeness automatically.',
      ],
      practiceQuestions: [
        {
          id: 'p-5-2',
          question: 'How many swaps at most occur when inserting into a heap of 1,023 elements?',
          hint: 'Tree height is floor(log₂(1023)).',
          solution: 'At most 9 swaps.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-2',
          question: 'During Heap Insertion, where is the new element placed BEFORE Heapify-Up starts?',
          options: ['At index 0 (root)', 'At the first empty leaf (end of array)', 'In the middle', 'At index 1'],
          correctIndex: 1,
          explanation: 'Placing at the end preserves the Complete Binary Tree structure.',
        },
      ],
    },
  },
  {
    id: 'heap-deletion',
    unitId: 'unit-5',
    unitNumber: 5,
    title: 'Heap Deletion (Extract Root & Heapify-Down)',
    shortTitle: 'Heap Deletion',
    subtopics: ['Remove Root', 'Move Last Leaf to Root', 'Sift-Down / Heapify-Down'],
    learningObjectives: [
      'Delete the root by replacing it with the last leaf and sifting down.',
      'Understand why Heapify-Down picks the larger child (Max Heap) or smaller child (Min Heap).',
    ],
    visualizerKind: 'heap',
    visualizerPreset: 'delete',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Heap Deletion removes the root (highest/lowest element), moves the last leaf into index 0 to keep the tree complete, and pushes it downward (Heapify-Down).',
      whyNeedIt:
        'Every Priority Queue pop() and every iteration of HeapSort runs this exact Heapify-Down routine.',
      realWorldAnalogy:
        'The CEO retires; the newest junior employee temporarily takes the desk and steps down beneath whichever direct report is stronger until the hierarchy is valid again.',
      howItWorks: [
        'Save root = h[0].',
        'Move last element h[n-1] to h[0] and pop_back().',
        'Compare h[i] with left (2i+1) and right (2i+2).',
        'Swap with the largest child (Max Heap) if that child beats h[i], and repeat downward.',
      ],
      algorithmSteps: [
        'Replace h[0] = h.back(); h.pop_back().',
        'Set i = 0.',
        'Find best among i, 2i+1, 2i+2.',
        'If best != i, swap(h[i], h[best]), set i = best, repeat.',
      ],
      cppCode: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void heapifyDown(vector<int>& h, int n, int i) {
    while (true) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && h[l] > h[largest]) largest = l;
        if (r < n && h[r] > h[largest]) largest = r;
        if (largest == i) break;
        swap(h[i], h[largest]);
        i = largest;
    }
}

int extractMax(vector<int>& h) {
    int top = h[0];
    h[0] = h.back(); h.pop_back();
    if (!h.empty()) heapifyDown(h, h.size(), 0);
    return top;
}

int main() {
    vector<int> h = {90, 75, 80, 40, 50};
    cout << "Removed " << extractMax(h) << " -> ";
    for (int x : h) cout << x << " ";
    cout << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'MaxHeap {90, 75, 80, 40, 50}, extractMax',
        output: 'Removed 90 -> {80, 75, 50, 40}',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(log n)',
        worst: 'O(log n)',
        explanation: 'At most height log₂(n) downward swaps.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Iterative heapify-down runs in O(1) space.',
      },
      commonMistakes: [
        'Swapping with the smaller child instead of the larger child in a Max Heap!',
      ],
      importantObservations: [
        'In a Max Heap, you MUST swap with the LARGER of the two children so the new parent dominates both.',
      ],
      practiceQuestions: [
        {
          id: 'p-5-3',
          question: 'Why do we move the LAST element to root instead of shifting the whole array left?',
          hint: 'What happens to completeness and time complexity?',
          solution: 'Shifting breaks the tree parent-child index links and takes O(n); moving the last element keeps the tree complete and takes O(log n).',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-3',
          question: 'During Heapify-Down in a Max Heap, a parent violates order against both children. Which child must it swap with?',
          options: ['Always the left child', 'Always the right child', 'The larger child', 'The smaller child'],
          correctIndex: 2,
          explanation: 'Swapping with the larger child guarantees the new parent is >= both children.',
        },
      ],
    },
  },
  {
    id: 'heap-sort',
    unitId: 'unit-5',
    unitNumber: 5,
    title: 'HeapSort',
    shortTitle: 'HeapSort',
    subtopics: ['Build Max Heap O(n)', 'Repeated Extract-Max to End', 'In-Place O(n log n)'],
    learningObjectives: [
      'Build a Max Heap in-place, then repeatedly swap root to the end and shrink heap size.',
      'See both the shrinking 3D Heap Tree and growing sorted array suffix.',
    ],
    visualizerKind: 'heap',
    visualizerPreset: 'heapsort',
    estimatedMinutes: 15,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'HeapSort sorts an array in-place in O(n log n) worst-case time by first turning the array into a Max Heap, then repeatedly swapping the largest element (index 0) to the end.',
      whyNeedIt:
        'HeapSort combines Merge Sort’s guaranteed O(n log n) worst case with Quick Sort’s O(1) in-place auxiliary memory!',
      realWorldAnalogy:
        'Always crowning the tallest remaining person in a tournament and asking them to step onto the sorted podium at the back of the line.',
      howItWorks: [
        'Phase 1: Build Max Heap from i = n/2 - 1 down to 0.',
        'Phase 2: For end = n - 1 down to 1: swap(arr[0], arr[end]) and call heapifyDown(arr, end, 0).',
      ],
      algorithmSteps: [
        'Build Max Heap in O(n).',
        'For i = n - 1 down to 1:',
        '  Swap arr[0] and arr[i] (places max at sorted end).',
        '  Call heapifyDown(arr, i, 0) on reduced heap size i.',
      ],
      cppCode: `#include <iostream>
#include <utility>
using namespace std;

void heapifyDownArr(int arr[], int n, int i) {
    while (true) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && arr[l] > arr[largest]) largest = l;
        if (r < n && arr[r] > arr[largest]) largest = r;
        if (largest == i) break;
        swap(arr[i], arr[largest]);
        i = largest;
    }
}

void heapSort(int arr[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--)
        heapifyDownArr(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(arr[0], arr[i]);
        heapifyDownArr(arr, i, 0);
    }
}

int main() {
    int arr[] = {42, 18, 73, 29, 55, 11};
    heapSort(arr, 6);
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
      cppInputOutput: {
        input: '{42, 18, 73, 29, 55, 11}',
        output: '11 18 29 42 55 73',
      },
      timeComplexity: {
        best: 'O(n log n)',
        average: 'O(n log n)',
        worst: 'O(n log n)',
        explanation: 'Build heap is O(n) plus n-1 extractions of O(log n) each.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Completely in-place inside the input array.',
      },
      commonMistakes: [
        'Passing n instead of i as the heap size during Phase 2 heapifyDown, corrupting already-sorted suffix elements!',
      ],
      importantObservations: [
        'HeapSort is NOT stable, unlike Merge Sort.',
      ],
      practiceQuestions: [
        {
          id: 'p-5-4',
          question: 'Why does Build Max Heap start at index n/2 - 1 instead of n - 1?',
          hint: 'What kind of nodes are indices n/2 to n - 1?',
          solution: 'Indices n/2..n-1 are all leaves, which are already valid 1-node heaps.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-4',
          question: 'Which property gives HeapSort an advantage over Merge Sort?',
          options: [
            'HeapSort is stable',
            'HeapSort sorts in O(1) auxiliary space',
            'HeapSort runs in O(n) worst case',
            'HeapSort requires no comparisons',
          ],
          correctIndex: 1,
          explanation: 'HeapSort is O(n log n) worst-case AND O(1) in-place space.',
        },
      ],
    },
  },
  {
    id: 'hashing-intro-functions',
    unitId: 'unit-5',
    unitNumber: 5,
    title: 'Hashing Introduction, Hash Functions & Hash Tables',
    shortTitle: 'Hashing & Hash Functions',
    subtopics: ['Direct Mapping vs Hashing', 'Division Method (k mod m)', 'Load Factor α', 'Collisions'],
    learningObjectives: [
      'Compute bucket indices with hash functions h(k) = k mod m.',
      'Understand why collisions are inevitable (Pigeonhole Principle) and how Load Factor affects speed.',
    ],
    visualizerKind: 'hashing',
    visualizerPreset: 'chaining',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Hashing maps arbitrarily large keys into compact fixed-size Hash Table bucket indices using a Hash Function h(k), achieving near O(1) average lookup.',
      whyNeedIt:
        'Arrays need small integer indices; BSTs take O(log n). Hash tables power dictionaries, caches, symbol tables, and database indexes in O(1) expected time.',
      realWorldAnalogy:
        'Filing student records into 10 cubbies labeled 0–9 by taking the last digit of their ID number (ID mod 10).',
      howItWorks: [
        'Hash function h(k) = k % tableSize turns key k into bucket index 0..m-1.',
        'A Collision happens when two different keys map to the same index (e.g., 17 % 7 = 3 and 24 % 7 = 3).',
        'Load Factor α = n / m measures how full the table is.',
      ],
      algorithmSteps: [
        'Choose prime table size m to distribute keys evenly.',
        'Compute index = key % m.',
        'If slot is empty, store key; if occupied, resolve collision.',
      ],
      cppCode: `#include <iostream>
using namespace std;

int hashFunc(int key, int m) {
    return ((key % m) + m) % m; // Safe modulo for positive & negative keys
}

int main() {
    int m = 7;
    for (int k : {19, 26, 13, 40})
        cout << "h(" << k << ") = " << hashFunc(k, m) << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'keys = {19, 26, 13, 40}, m = 7',
        output: 'h(19)=5, h(26)=5 (collision!), h(13)=6, h(40)=5',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(1)',
        worst: 'O(n) if all keys collide',
        explanation: 'Good hash functions keep α small so lookups remain O(1) on average.',
      },
      spaceComplexity: {
        auxiliary: 'O(m + n)',
        explanation: 'Table of m buckets storing n keys.',
      },
      commonMistakes: [
        'Choosing table size m as a multiple of 10 or power of 2 when keys share patterns, creating massive collisions (prime m works far better).',
      ],
      importantObservations: [
        'Enter custom keys in the 3D Hash Table to watch h(k) calculations and collisions live!',
      ],
      practiceQuestions: [
        {
          id: 'p-5-5',
          question: 'Why are prime numbers preferred for table size m in Division Hashing h(k) = k mod m?',
          hint: 'Think about keys that are multiples of 2, 5, or 10.',
          solution: 'A prime m has no common factors with powers of 2 or 10, spreading patterned keys uniformly across buckets.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-5',
          question: 'What is a collision in hashing?',
          options: [
            'When the hash table is completely empty',
            'When two distinct keys map to the same bucket index',
            'When a key is negative',
            'When load factor equals 0',
          ],
          correctIndex: 1,
          explanation: 'A collision occurs whenever h(k1) == h(k2) for k1 != k2.',
        },
      ],
    },
  },
  {
    id: 'open-hashing-chaining',
    unitId: 'unit-5',
    unitNumber: 5,
    title: 'Open Hashing (Separate Chaining)',
    shortTitle: 'Separate Chaining',
    subtopics: ['Bucket Linked Lists', 'Handling Unlimited Collisions', 'Deletion Simplicity'],
    learningObjectives: [
      'Visualize each hash bucket holding a linked chain of colliding keys.',
      'See why Separate Chaining allows Load Factor α > 1.',
    ],
    visualizerKind: 'hashing',
    visualizerPreset: 'chaining',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Open Hashing (Separate Chaining) stores a linked list inside every hash bucket so any keys colliding at the same index simply append to that bucket’s chain.',
      whyNeedIt:
        'It never runs out of slots when α approaches 1 and makes deletion trivial without tombstones.',
      realWorldAnalogy:
        'Multiple letters addressed to residents of Apartment Building #5 are stacked together in Mailbox #5.',
      howItWorks: [
        'Compute idx = h(key).',
        'Insert key into the linked list at table[idx].',
        'To search, hash to idx and scan only that short bucket chain.',
      ],
      algorithmSteps: [
        'Compute idx = key % tableSize.',
        'Check if key exists in bucket[idx].',
        'Append node to bucket[idx] chain.',
      ],
      cppCode: `#include <iostream>
#include <vector>
#include <list>
using namespace std;

class ChainedHash {
    int m;
    vector<list<int>> buckets;
public:
    ChainedHash(int size) : m(size), buckets(size) {}
    void insert(int k) { buckets[k % m].push_back(k); }
    bool search(int k) {
        for (int x : buckets[k % m]) if (x == k) return true;
        return false;
    }
    void printBucket(int idx) {
        cout << "Bucket[" << idx << "]: ";
        for (int x : buckets[idx]) cout << x << " -> ";
        cout << "NULL\\n";
    }
};

int main() {
    ChainedHash ht(7);
    ht.insert(12); ht.insert(19); ht.insert(26);
    ht.printBucket(5);
    return 0;
}`,
      cppInputOutput: {
        input: 'Insert 12, 19, 26 into size 7',
        output: 'Bucket[5]: 12 -> 19 -> 26',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(1 + α)',
        worst: 'O(n)',
        explanation: 'Average chain length is load factor α = n / m.',
      },
      spaceComplexity: {
        auxiliary: 'O(m + n)',
        explanation: 'Requires extra pointer space for linked list nodes.',
      },
      commonMistakes: [
        'Confusing "Open Hashing" (Chaining — keys live outside the table array) with "Open Addressing" (Closed Hashing — keys live inside the table array!).',
      ],
      importantObservations: [
        'Notice how colliding blocks stack out into 3D chains from each bucket slot!',
      ],
      practiceQuestions: [
        {
          id: 'p-5-6',
          question: 'Can Separate Chaining store 20 keys in a table of size 7?',
          hint: 'Does a chain have a fixed cap?',
          solution: 'Yes! Load factor becomes 20/7 ≈ 2.86, meaning ~3 nodes per bucket on average.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-6',
          question: 'In Separate Chaining, what is the average search time when load factor is α = n/m?',
          options: ['O(1 + α)', 'O(n²)', 'O(log n)', 'O(m!)'],
          correctIndex: 0,
          explanation: 'Hashing takes O(1) and scanning the chain inspects α elements on average.',
        },
      ],
    },
  },
  {
    id: 'closed-hashing-linear-probing',
    unitId: 'unit-5',
    unitNumber: 5,
    title: 'Closed Hashing (Open Addressing) & Linear Probing',
    shortTitle: 'Linear Probing',
    subtopics: ['In-Table Probing', '(h(k) + i) mod m', 'Primary Clustering'],
    learningObjectives: [
      'Trace Linear Probing step by step when buckets collide.',
      'Observe Primary Clustering as consecutive occupied runs grow.',
    ],
    visualizerKind: 'hashing',
    visualizerPreset: 'linear',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Closed Hashing (Open Addressing) stores ALL keys directly inside the table array. Linear Probing resolves collisions by checking (h(k) + 1) % m, (h(k) + 2) % m, etc., until an empty slot is found.',
      whyNeedIt:
        'Zero linked-list pointer overhead and awesome CPU cache locality because probing scans adjacent slots.',
      realWorldAnalogy:
        'Parking in a street lot: if your assigned spot #5 is taken, you drive forward checking #6, #7, #8 until you find an empty space.',
      howItWorks: [
        'Start at probe i = 0.',
        'Compute slot = (h(k) + i) % m.',
        'If slot is occupied, increment i and probe the next slot sequentially.',
      ],
      algorithmSteps: [
        'For i = 0 to m - 1:',
        '  idx = (key % m + i) % m.',
        '  If table[idx] is EMPTY, place key and stop.',
        '  Else collision! Increment i.',
      ],
      cppCode: `#include <iostream>
#include <vector>
using namespace std;

int insertLinear(vector<int>& table, int key) {
    int m = table.size();
    for (int i = 0; i < m; i++) {
        int idx = (key % m + i) % m;
        if (table[idx] == -1) { table[idx] = key; return idx; }
    }
    return -1; // Table full
}

int main() {
    vector<int> t(7, -1);
    for (int k : {12, 19, 26})
        cout << k << " -> slot " << insertLinear(t, k) << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Table size 7, insert 12, 19, 26',
        output: '12->5, 19->6, 26->0 (wrapped!)',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(1 / (1 - α))',
        worst: 'O(n)',
        explanation: 'Fast when load factor α < 0.7; degrades sharply as clusters fill the table.',
      },
      spaceComplexity: {
        auxiliary: 'O(1) extra',
        explanation: 'No linked list pointers needed; all elements live inside the array.',
      },
      commonMistakes: [
        'Deleting an element in open addressing by setting it to EMPTY instead of a DELETED tombstone — which breaks probe chains for later keys!',
      ],
      importantObservations: [
        'Watch Primary Clustering happen in the 3D buckets when you insert multiple colliding keys!',
      ],
      practiceQuestions: [
        {
          id: 'p-5-7',
          question: 'What is Primary Clustering?',
          hint: 'Watch adjacent blocks fill up.',
          solution: 'Long contiguous blocks of occupied slots form and grow faster because any key landing inside the block walks to its end and extends it.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-7',
          question: 'What is the main drawback of Linear Probing as the table fills up?',
          options: ['Requires pointers', 'Primary Clustering', 'Cannot use integers', 'Needs recursion'],
          correctIndex: 1,
          explanation: 'Linear probing creates long runs of occupied slots (primary clustering) that lengthen search probes.',
        },
      ],
    },
  },
  {
    id: 'quadratic-probing-double-hashing',
    unitId: 'unit-5',
    unitNumber: 5,
    title: 'Quadratic Probing & Double Hashing',
    shortTitle: 'Quadratic & Double Hashing',
    subtopics: ['Quadratic Probing (h(k) + i²) mod m', 'Secondary Clustering', 'Double Hashing (h₁(k) + i·h₂(k)) mod m'],
    learningObjectives: [
      'Reduce primary clustering using quadratic steps i² or a second hash function h₂(k).',
      'Compare probe sequences visually between Quadratic Probing and Double Hashing.',
    ],
    visualizerKind: 'hashing',
    visualizerPreset: 'double',
    estimatedMinutes: 14,
    difficulty: 'Advanced',
    content: {
      whatIsIt:
        'Quadratic Probing jumps by squared steps (h(k) + i²) mod m, while Double Hashing computes a key-specific step size using a second hash function h₂(k) so colliding keys follow different probe paths.',
      whyNeedIt:
        'Eliminates Primary Clustering (Quadratic) and even Secondary Clustering (Double Hashing), keeping open-addressed tables fast at higher load factors.',
      realWorldAnalogy:
        'Instead of walking one parking spot at a time, Quadratic jumps +1, +4, +9 spots; Double Hashing gives each car its own custom jump distance!',
      howItWorks: [
        'Quadratic Probing: slot = (h₁(k) + i²) % m.',
        'Double Hashing: slot = (h₁(k) + i * h₂(k)) % m, where h₂(k) = R - (k % R) is NEVER zero (R prime < m).',
      ],
      algorithmSteps: [
        'Compute h1 = k % m.',
        'For Quadratic: try (h1 + i*i) % m.',
        'For Double Hashing: compute h2 = R - (k % R), try (h1 + i*h2) % m.',
      ],
      cppCode: `#include <iostream>
#include <vector>
using namespace std;

int insertDoubleHash(vector<int>& t, int k, int R) {
    int m = t.size(), h1 = k % m, h2 = R - (k % R);
    for (int i = 0; i < m; i++) {
        int idx = (h1 + i * h2) % m;
        if (t[idx] == -1) { t[idx] = k; return idx; }
    }
    return -1;
}

int main() {
    vector<int> t(7, -1);
    for (int k : {12, 19, 26})
        cout << k << " -> slot " << insertDoubleHash(t, k, 5) << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'm = 7, R = 5, insert 12 then 19',
        output: '12->5; 19: h1=5, h2=5-(19%5)=1 -> probes 5, 6',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(1 / (1 - α))',
        worst: 'O(n)',
        explanation: 'Double hashing approximates uniform random probing closely.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Purely in-table array probing.',
      },
      commonMistakes: [
        'Allowing h₂(k) to return 0 — which causes an infinite loop probing the exact same slot forever!',
      ],
      importantObservations: [
        'Switch between Quadratic Probing and Double Hashing inside the 3D visualizer!',
      ],
      practiceQuestions: [
        {
          id: 'p-5-8',
          question: 'Why must h₂(k) never evaluate to 0 in Double Hashing?',
          hint: 'What is h1 + i * 0?',
          solution: 'If h₂(k) == 0, every probe i lands on the exact same collided slot h₁(k).',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-8',
          question: 'Which open addressing technique eliminates BOTH primary and secondary clustering?',
          options: ['Linear Probing', 'Quadratic Probing', 'Double Hashing', 'Separate Chaining'],
          correctIndex: 2,
          explanation: 'Because step size h₂(k) depends on the key itself, even keys with the same initial hash probe different sequences.',
        },
      ],
    },
  },
];
