import { TopicDefinition } from '../../types/syllabus';

export const UNIT4_TOPICS: TopicDefinition[] = [
  {
    id: 'recursion-intro',
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'Introduction to Recursion',
    shortTitle: 'Introduction to Recursion',
    subtopics: ['Base Case & Recursive Case', 'Call Stack Frames', 'Recursion Tree', 'Stack Overflow'],
    learningObjectives: [
      'Trace how recursive calls push onto and unwind from the system Call Stack.',
      'Visualize both the Call Stack and the branching Recursion Tree.',
    ],
    visualizerKind: 'recursion',
    visualizerPreset: 'factorial-fib',
    estimatedMinutes: 14,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Recursion is a technique where a function calls itself on a smaller subproblem until it hits a Base Case that returns directly without further calls.',
      whyNeedIt:
        'Tree traversals, Towers of Hanoi, Merge Sort, Quick Sort, and DFS are far simpler and cleaner when expressed recursively.',
      realWorldAnalogy:
        'Opening nested Russian Matryoshka dolls: you open each doll to find a smaller doll inside (Recursive Case) until you hit the tiniest solid doll (Base Case), then close them back up.',
      howItWorks: [
        'Base Case: stops recursion immediately (e.g., if n <= 1 return 1).',
        'Recursive Case: breaks problem into smaller instance (e.g., n * fact(n - 1)).',
        'Every active call sits on the Call Stack until its child call returns.',
      ],
      algorithmSteps: [
        'Check Base Case first; if satisfied, return result.',
        'Push a new frame for the smaller subproblem(s).',
        'Wait for child frame return value.',
        'Combine result, pop frame, and return to caller.',
      ],
      cppCode: `#include <iostream>
using namespace std;

int factorial(int n) {
    if (n <= 1) return 1;        // Base Case
    int sub = factorial(n - 1);  // Recursive Case
    return n * sub;              // Unwind & Multiply
}

int main() {
    cout << "5! = " << factorial(5) << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'n = 5',
        output: '5! = 120',
      },
      timeComplexity: {
        best: 'O(n) factorial / O(2^n) naive fib',
        average: 'O(n) / O(2^n)',
        worst: 'O(n) / O(2^n)',
        explanation: 'Single-branch recursion runs in O(n); branching Fibonacci without memoization grows as O(2ⁿ).',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Maximum depth of the call stack determines stack memory usage.',
      },
      commonMistakes: [
        'Omitting or unreachable Base Case -> infinite recursion -> Stack Overflow crash!',
      ],
      importantObservations: [
        'Toggle between Factorial (linear call chain) and Fibonacci (branching recursion tree) in the 3D viewer!',
      ],
      practiceQuestions: [
        {
          id: 'p-4-1',
          question: 'Why does naive recursive Fibonacci(n) take O(2ⁿ) time?',
          hint: 'Look at the recursion tree for fib(4).',
          solution: 'It recomputes identical subproblems like fib(2) and fib(1) exponentially many times.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-1',
          question: 'What happens if a recursive function has no Base Case?',
          options: [
            'It returns 0 automatically',
            'It runs faster in O(1)',
            'It causes infinite recursion and Stack Overflow',
            'The compiler converts it to a loop',
          ],
          correctIndex: 2,
          explanation: 'Without a stopping base case, frames keep pushing onto the call stack until memory runs out.',
        },
      ],
    },
  },
  {
    id: 'towers-of-hanoi',
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'Towers of Hanoi',
    shortTitle: 'Towers of Hanoi',
    subtopics: ['3 Pegs & n Disks', 'Recursive Subproblem Split', '2ⁿ - 1 Minimum Moves'],
    learningObjectives: [
      'Solve Towers of Hanoi for n disks step by step in 3D.',
      'Understand why total moves equal 2ⁿ - 1.',
    ],
    visualizerKind: 'hanoi',
    visualizerPreset: 'hanoi',
    estimatedMinutes: 14,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Towers of Hanoi moves n disks of different sizes from Source peg (A) to Destination peg (C) using Auxiliary peg (B), moving 1 disk at a time and never placing a larger disk on a smaller one.',
      whyNeedIt:
        'It is the classic demonstration of how a seemingly impossible puzzle collapses into 3 lines of recursion.',
      realWorldAnalogy:
        'Moving a stack of differently sized pancakes onto another plate using one spare plate without ever squashing a smaller pancake underneath a bigger one.',
      howItWorks: [
        'Step 1: Recursively move top n-1 disks from Source -> Auxiliary (using Dest as helper).',
        'Step 2: Move the largest disk n from Source -> Destination.',
        'Step 3: Recursively move those n-1 disks from Auxiliary -> Destination (using Source as helper).',
      ],
      algorithmSteps: [
        'If n == 1: move disk 1 from src to dst and return.',
        'hanoi(n - 1, src, dst, aux).',
        'Move disk n from src to dst.',
        'hanoi(n - 1, aux, src, dst).',
      ],
      cppCode: `#include <iostream>
using namespace std;

void hanoi(int n, char src, char aux, char dst) {
    if (n == 1) {
        cout << "Move disk 1: " << src << " -> " << dst << endl;
        return;
    }
    hanoi(n - 1, src, dst, aux);
    cout << "Move disk " << n << ": " << src << " -> " << dst << endl;
    hanoi(n - 1, aux, src, dst);
}

int main() {
    hanoi(3, 'A', 'B', 'C');
    return 0;
}`,
      cppInputOutput: {
        input: 'n = 3 disks on Peg A',
        output: '7 optimal moves from A to C',
      },
      timeComplexity: {
        best: 'O(2ⁿ)',
        average: 'O(2ⁿ)',
        worst: 'O(2ⁿ)',
        explanation: 'Recurrence T(n) = 2T(n-1) + 1 solves to exactly 2ⁿ - 1 moves.',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Call stack reaches maximum depth n.',
      },
      commonMistakes: [
        'Swapping the aux and dst arguments incorrectly in the two recursive calls.',
      ],
      importantObservations: [
        'Adjust the disk slider (2 to 5 disks) in the 3D scene and watch 2ⁿ - 1 optimal moves animate!',
      ],
      practiceQuestions: [
        {
          id: 'p-4-2',
          question: 'How many moves are required for 4 disks in Towers of Hanoi?',
          hint: 'Use 2^n - 1.',
          solution: '2^4 - 1 = 15 moves.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-2',
          question: 'What is the exact minimum number of moves to solve Towers of Hanoi with n disks?',
          options: ['n²', '2n - 1', '2ⁿ - 1', 'n!'],
          correctIndex: 2,
          explanation: 'T(n) = 2T(n-1) + 1 gives 2ⁿ - 1 moves.',
        },
      ],
    },
  },
  {
    id: 'binary-trees-types',
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'Binary Trees, Complete & Extended Binary Trees',
    shortTitle: 'Binary, Complete & Extended Trees',
    subtopics: ['Root, Parent, Child, Leaf', 'Strict / Full Binary Tree', 'Complete Binary Tree', 'Extended Binary Tree (2-Tree)'],
    learningObjectives: [
      'Differentiate general Binary Trees, Complete Binary Trees, and Extended Binary Trees.',
      'Understand internal nodes vs external (dummy/square) nodes in an Extended Binary Tree.',
    ],
    visualizerKind: 'tree',
    visualizerPreset: 'types',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'A Binary Tree is a hierarchical structure where every node has at most two children (left and right). Complete and Extended Binary Trees are crucial specialized shapes.',
      whyNeedIt:
        'Complete Binary Trees allow gap-free array storage (powering Heaps), while Extended Binary Trees convert every null link into an external leaf for path-length & Huffman coding proofs.',
      realWorldAnalogy:
        'A single-elimination tournament bracket or a family decision flowchart with Yes/No branches.',
      howItWorks: [
        'Binary Tree: each node has 0, 1, or 2 children.',
        'Complete Binary Tree: all levels completely filled except possibly the last, which fills strictly left-to-right.',
        'Extended Binary Tree: every null child pointer is replaced with an External (dummy) square node so every internal node has exact degree 2.',
      ],
      algorithmSteps: [
        'Identify root node at depth 0.',
        'Check left-to-right level completeness for Complete Binary Trees.',
        'Replace null pointers with external nodes (E = I + 1) for Extended Binary Trees.',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct TreeNode {
    int data;
    TreeNode *left, *right;
    TreeNode(int v) : data(v), left(nullptr), right(nullptr) {}
};

int countNodes(TreeNode* root) {
    if (!root) return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}

int main() {
    TreeNode* root = new TreeNode(10);
    root->left = new TreeNode(20);
    root->right = new TreeNode(30);
    cout << "Total nodes: " << countNodes(root) << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Root 10 with children 20, 30',
        output: 'Total nodes: 3',
      },
      timeComplexity: {
        best: 'O(n) tree properties',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Counting nodes or checking completeness visits each node once.',
      },
      spaceComplexity: {
        auxiliary: 'O(h)',
        explanation: 'Recursion depth equals tree height h (O(log n) balanced, O(n) skewed).',
      },
      commonMistakes: [
        'Confusing Full Binary Tree (0 or 2 children) with Complete Binary Tree (filled level-by-level left-to-right).',
      ],
      importantObservations: [
        'In any Extended Binary Tree with I internal nodes, there are always E = I + 1 external nodes!',
      ],
      practiceQuestions: [
        {
          id: 'p-4-3',
          question: 'If an Extended Binary Tree has 7 internal nodes, how many external nodes does it have?',
          hint: 'Use E = I + 1.',
          solution: '8 external nodes.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-3',
          question: 'In a Complete Binary Tree, if the last level is partially filled, nodes must be filled:',
          options: [
            'From right to left',
            'From left to right without gaps',
            'At random leaves',
            'Only under the right subtree',
          ],
          correctIndex: 1,
          explanation: 'Complete Binary Trees fill every level left-to-right so they map cleanly onto contiguous arrays.',
        },
      ],
    },
  },
  {
    id: 'binary-tree-representation',
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'Binary Tree Memory Representation (Sequential & Linked)',
    shortTitle: 'Tree Memory Representation',
    subtopics: ['Sequential (Array) Representation', 'Left = 2i + 1, Right = 2i + 2', 'Linked Node Representation'],
    learningObjectives: [
      'Map any binary tree node at index i to left child 2i+1, right child 2i+2, and parent (i-1)/2.',
      'Understand when Linked representation saves massive space over Sequential arrays.',
    ],
    visualizerKind: 'tree',
    visualizerPreset: 'representation',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Binary trees can be stored in memory either Sequentially inside a flat array (by level-order formulas) or as Linked heap nodes with left and right pointers.',
      whyNeedIt:
        'Sequential storage eliminates pointers for complete trees (like Heaps), whereas Linked storage avoids wasted empty array slots on sparse or skewed trees.',
      realWorldAnalogy:
        'Sequential is like fixed numbered apartments in a grid (leaving empty rooms if someone doesn’t live there); Linked is building houses only for people who exist and connecting them with roads.',
      howItWorks: [
        'Sequential (0-indexed): Root at 0. For node at i -> Left child at 2i + 1, Right child at 2i + 2, Parent at floor((i - 1) / 2).',
        'Linked: Each node struct holds { data, TreeNode* left, TreeNode* right }.',
      ],
      algorithmSteps: [
        'Assign level-order index i starting at 0 for root.',
        'Compute left = 2*i + 1 and right = 2*i + 2.',
        'Compare array slot count (2^h - 1) vs actual node count.',
      ],
      cppCode: `#include <iostream>
using namespace std;

int main() {
    // Sequential Array Representation of tree: 10 -> (20, 30) -> (40, 50)
    int tree[] = {10, 20, 30, 40, 50};
    int i = 1; // Node 20
    cout << "Node=" << tree[i]
         << ", Left=" << tree[2 * i + 1]
         << ", Right=" << tree[2 * i + 2]
         << ", Parent=" << tree[(i - 1) / 2] << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'tree = {10, 20, 30, 40, 50}, index i = 1',
        output: 'Node=20, Left=40, Right=50, Parent=10',
      },
      timeComplexity: {
        best: 'O(1) child/parent lookup',
        average: 'O(1)',
        worst: 'O(1)',
        explanation: 'Both array arithmetic and direct pointers jump to children in O(1).',
      },
      spaceComplexity: {
        auxiliary: 'O(n) linked / O(2ʰ) worst sequential',
        explanation: 'A skewed tree of height h wastes up to 2ʰ array slots in sequential representation!',
      },
      commonMistakes: [
        'Mixing up 0-based formulas (2i+1, 2i+2) with 1-based formulas (2i, 2i+1).',
      ],
      importantObservations: [
        'Use the toggle in the 3D scene to inspect both Linked Pointers and Sequential Array Slots side by side!',
      ],
      practiceQuestions: [
        {
          id: 'p-4-4',
          question: 'In a 0-indexed array representation, what is the parent index of the node at index 6?',
          hint: 'Use floor((i - 1) / 2).',
          solution: 'floor((6 - 1) / 2) = 2.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-4',
          question: 'In a 0-indexed sequential binary tree array, where is the right child of node i located?',
          options: ['2i', '2i + 1', '2i + 2', '(i - 1) / 2'],
          correctIndex: 2,
          explanation: 'Left child is 2i + 1 and right child is 2i + 2.',
        },
      ],
    },
  },
  {
    id: 'tree-traversals',
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'Tree Traversals: In-order, Pre-order & Post-order',
    shortTitle: 'In/Pre/Post-order Traversals',
    subtopics: ['In-order (LNR)', 'Pre-order (NLR)', 'Post-order (LRN)', 'Visiting Order Animation'],
    learningObjectives: [
      'Trace In-order, Pre-order, and Post-order traversals on a 3D binary tree.',
      'Understand why In-order on a BST produces sorted output.',
    ],
    visualizerKind: 'tree',
    visualizerPreset: 'traversal',
    estimatedMinutes: 15,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Tree Traversal systematically visits every node in a binary tree exactly once in a deterministic order defined by when the current Node (N) is visited relative to Left (L) and Right (R).',
      whyNeedIt:
        'Pre-order clones/serializes trees; In-order retrieves sorted BST keys; Post-order safely deletes child nodes before freeing parents.',
      realWorldAnalogy:
        'Inspecting rooms in a multi-wing building: you either inspect the lobby first (Pre), between wings (In), or after checking both wings (Post).',
      howItWorks: [
        'In-order (L - N - R): Visit Left subtree -> Process Node -> Visit Right subtree.',
        'Pre-order (N - L - R): Process Node -> Visit Left subtree -> Visit Right subtree.',
        'Post-order (L - R - N): Visit Left subtree -> Visit Right subtree -> Process Node.',
      ],
      algorithmSteps: [
        'If node == nullptr, return.',
        'Pre-order prints before both recursive calls.',
        'In-order prints between left and right calls.',
        'Post-order prints after both recursive calls.',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct Node { int v; Node *l, *r; Node(int x):v(x),l(0),r(0){} };

void inorder(Node* root) {
    if (!root) return;
    inorder(root->l);
    cout << root->v << " ";
    inorder(root->r);
}
void preorder(Node* root) {
    if (!root) return;
    cout << root->v << " ";
    preorder(root->l);
    preorder(root->r);
}
void postorder(Node* root) {
    if (!root) return;
    postorder(root->l);
    postorder(root->r);
    cout << root->v << " ";
}

int main() {
    Node* r = new Node(40);
    r->l = new Node(20); r->r = new Node(60);
    r->l->l = new Node(10); r->l->r = new Node(30);
    r->r->l = new Node(50); r->r->r = new Node(70);
    cout << "In-order: "; inorder(r); cout << endl;
    cout << "Pre-order: "; preorder(r); cout << endl;
    cout << "Post-order: "; postorder(r); cout << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'BST root 40, left 20(10,30), right 60(50,70)',
        output: 'In-order: 10 20 30 40 50 60 70',
      },
      timeComplexity: {
        best: 'O(n)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Every node is visited once during traversal.',
      },
      spaceComplexity: {
        auxiliary: 'O(h)',
        explanation: 'Call stack grows up to the height h of the tree.',
      },
      commonMistakes: [
        'Mixing up Pre-order and Post-order output positions.',
      ],
      importantObservations: [
        'Switch between In-order, Pre-order, and Post-order modes in the 3D panel to watch exact visit highlights!',
      ],
      practiceQuestions: [
        {
          id: 'p-4-5',
          question: 'Which traversal is used to safely delete/free every node of a binary tree?',
          hint: 'Can you delete a parent before accessing its children?',
          solution: 'Post-order (L-R-N), because both children are deleted before the parent is freed.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-5',
          question: 'Which traversal of a Binary Search Tree yields elements in ascending sorted order?',
          options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'],
          correctIndex: 1,
          explanation: 'In-order visits smaller left subtree, then node, then larger right subtree.',
        },
      ],
    },
  },
  {
    id: 'bst-intro-search',
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'Binary Search Tree (BST) & Searching',
    shortTitle: 'BST & Searching',
    subtopics: ['BST Ordering Invariant', 'Left < Node < Right', 'O(h) Search'],
    learningObjectives: [
      'Understand the BST invariant: all left descendants < node < all right descendants.',
      'Trace BST search decisions left or right at each node.',
    ],
    visualizerKind: 'tree',
    visualizerPreset: 'bst-search',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'A Binary Search Tree (BST) is a binary tree where every node’s left subtree holds smaller keys and its right subtree holds larger keys.',
      whyNeedIt:
        'A BST gives you Binary Search speed O(log n) while still supporting dynamic insertions and deletions!',
      realWorldAnalogy:
        'A signpost at every fork: "Smaller numbers turn Left, larger numbers turn Right."',
      howItWorks: [
        'Start at root.',
        'If key == curr->data -> Found!',
        'If key < curr->data -> move curr = curr->left.',
        'If key > curr->data -> move curr = curr->right.',
      ],
      algorithmSteps: [
        'Set curr = root.',
        'While curr != nullptr:',
        '  If curr->data == target, return curr.',
        '  Else if target < curr->data, curr = curr->left.',
        '  Else curr = curr->right.',
        'Return nullptr (not found).',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct Node { int data; Node *left, *right; Node(int v):data(v),left(0),right(0){} };

bool searchBST(Node* root, int target) {
    Node* curr = root;
    while (curr != nullptr) {
        if (curr->data == target) return true;
        if (target < curr->data) curr = curr->left;
        else curr = curr->right;
    }
    return false;
}

int main() {
    Node* r = new Node(50);
    r->left = new Node(30); r->right = new Node(70);
    r->left->left = new Node(20); r->left->right = new Node(40);
    cout << "Found 40: " << (searchBST(r, 40) ? "true" : "false") << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'BST {50, 30, 70, 20, 40}, target = 40',
        output: 'Found: true (50 -> 30 -> 40)',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(log n)',
        worst: 'O(n) skewed',
        explanation: 'Takes at most height h steps; O(log n) when balanced, O(n) if skewed like a chain.',
      },
      spaceComplexity: {
        auxiliary: 'O(1) iterative',
        explanation: 'Iterative search uses a single pointer.',
      },
      commonMistakes: [
        'Only checking immediate children instead of remembering the entire subtree must satisfy the bound.',
      ],
      importantObservations: [
        'Enter any target key in the visualizer to watch the search path illuminate through the 3D tree.',
      ],
      practiceQuestions: [
        {
          id: 'p-4-6',
          question: 'What happens if you insert {10, 20, 30, 40, 50} in order into a plain BST?',
          hint: 'Every new element goes to which child?',
          solution: 'It forms a right-skewed chain of height 5, degrading search to O(n).',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-6',
          question: 'What is the worst-case search time in an unbalanced Binary Search Tree with n nodes?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
          correctIndex: 2,
          explanation: 'An unbalanced BST can degenerate into a linked list of height n.',
        },
      ],
    },
  },
  {
    id: 'bst-insertion',
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'BST Insertion',
    shortTitle: 'BST Insertion',
    subtopics: ['Finding Empty Leaf Slot', 'Maintaining BST Invariant', 'Interactive Node Insert'],
    learningObjectives: [
      'Insert a new key at the exact nullptr leaf spot that preserves BST order.',
      'Experiment by inserting custom keys into the 3D BST.',
    ],
    visualizerKind: 'tree',
    visualizerPreset: 'bst-insert',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'BST Insertion navigates down the tree using key comparisons until it hits a nullptr link, then attaches the new node there.',
      whyNeedIt:
        'Keeps a collection dynamically searchable and sorted at all times without shifting arrays.',
      realWorldAnalogy:
        'Filing a new folder by following alphabetical cabinet dividers until you reach an empty slot.',
      howItWorks: [
        'If tree is empty, new node becomes root.',
        'Otherwise compare newKey with curr->data: go left if smaller, right if larger.',
        'Attach newNode when reaching nullptr.',
      ],
      algorithmSteps: [
        'If root == nullptr, return new Node(key).',
        'If key < root->data: root->left = insert(root->left, key).',
        'Else if key > root->data: root->right = insert(root->right, key).',
        'Return root.',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct Node { int data; Node *left, *right; Node(int v):data(v),left(0),right(0){} };

Node* insertBST(Node* root, int key) {
    if (!root) return new Node(key);
    if (key < root->data) root->left = insertBST(root->left, key);
    else if (key > root->data) root->right = insertBST(root->right, key);
    return root;
}

int main() {
    Node* r = nullptr;
    for (int k : {50, 30, 70, 20, 40, 35}) r = insertBST(r, k);
    cout << "Inserted 35 as left child of 40: " << r->left->right->left->data << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Insert 35 into BST {50, 30, 70, 20, 40}',
        output: '35 attached as left child of 40',
      },
      timeComplexity: {
        best: 'O(1) empty tree',
        average: 'O(log n)',
        worst: 'O(n)',
        explanation: 'Follows a single root-to-leaf path of length O(h).',
      },
      spaceComplexity: {
        auxiliary: 'O(h) recursive / O(1) iterative',
        explanation: 'Recursive version uses call stack depth h.',
      },
      commonMistakes: [
        'Forgetting to assign root->left = insertBST(root->left, key) — without assignment, the new node is lost!',
      ],
      importantObservations: [
        'Every new insertion in a standard BST lands at a leaf position.',
      ],
      practiceQuestions: [
        {
          id: 'p-4-7',
          question: 'Can a new key inserted into a standard BST ever replace an internal node?',
          hint: 'Where does the search terminate?',
          solution: 'No, standard BST insertion always attaches at a nullptr leaf link.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-7',
          question: 'Where is a newly inserted key always placed in a standard BST?',
          options: ['At the root', 'As a leaf node', 'At the minimum node', 'Randomly'],
          correctIndex: 1,
          explanation: 'Insertion walks down until hitting nullptr and creates a new leaf.',
        },
      ],
    },
  },
  {
    id: 'bst-deletion',
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'BST Deletion (All Three Cases)',
    shortTitle: 'BST Deletion (3 Cases)',
    subtopics: ['Case 1: Leaf Node', 'Case 2: One Child', 'Case 3: Two Children (In-order Successor)'],
    learningObjectives: [
      'Handle all three BST deletion cases accurately without breaking BST ordering.',
      'Find the In-order Successor (minimum in right subtree) for two-child deletion.',
    ],
    visualizerKind: 'tree',
    visualizerPreset: 'bst-delete',
    estimatedMinutes: 16,
    difficulty: 'Advanced',
    content: {
      whatIsIt:
        'BST Deletion removes a target key while preserving the Left < Node < Right invariant across three distinct structural cases.',
      whyNeedIt:
        'Removing an internal node with two children leaves two orphan subtrees that must remain properly ordered.',
      realWorldAnalogy:
        'When a manager leaves a company, either nobody is under them (Case 1), their single deputy steps up (Case 2), or the lowest-ranking senior lead from the right team takes over the title (Case 3).',
      howItWorks: [
        'Case 1 (0 children / Leaf): Simply remove the leaf.',
        'Case 2 (1 child): Bypass the node by replacing it with its single child.',
        'Case 3 (2 children): Find the In-order Successor (smallest key in right subtree), copy its value into the node, then delete that successor (which has at most 1 child!).',
      ],
      algorithmSteps: [
        'Search for target key recursively.',
        'If leaf -> delete and return nullptr.',
        'If 1 child -> return the non-null child and delete node.',
        'If 2 children -> find minNode in root->right, set root->data = minNode->data, recursively delete minNode->data from root->right.',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct Node { int data; Node *left, *right; Node(int v):data(v),left(0),right(0){} };

Node* findMin(Node* r) { while (r->left) r = r->left; return r; }

Node* deleteBST(Node* root, int key) {
    if (!root) return nullptr;
    if (key < root->data) root->left = deleteBST(root->left, key);
    else if (key > root->data) root->right = deleteBST(root->right, key);
    else {
        if (!root->left) { Node* t = root->right; delete root; return t; }
        if (!root->right) { Node* t = root->left; delete root; return t; }
        Node* succ = findMin(root->right); // Case 3: In-order successor
        root->data = succ->data;
        root->right = deleteBST(root->right, succ->data);
    }
    return root;
}

int main() {
    Node* r = new Node(50);
    r->left = new Node(30); r->right = new Node(70);
    r->right->left = new Node(60); r->right->right = new Node(80);
    r = deleteBST(r, 50);
    cout << "New root after deleting 50: " << r->data << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Delete 50 (2 children) from {50, 30, 70, 20, 40, 60, 80}',
        output: 'Root becomes 60 (In-order successor), 60 removed from right subtree',
      },
      timeComplexity: {
        best: 'O(log n)',
        average: 'O(log n)',
        worst: 'O(n)',
        explanation: 'At most two root-to-leaf paths of length h are traversed.',
      },
      spaceComplexity: {
        auxiliary: 'O(h)',
        explanation: 'Recursive call stack depth equals tree height h.',
      },
      commonMistakes: [
        'Picking an arbitrary child in Case 3 instead of the In-order Successor (min of right) or In-order Predecessor (max of left).',
      ],
      importantObservations: [
        'Test Case 1 (delete 20), Case 2 (delete 30/70), and Case 3 (delete 50) directly inside the 3D BST controls!',
      ],
      practiceQuestions: [
        {
          id: 'p-4-8',
          question: 'Why can the In-order Successor never have a left child?',
          hint: 'How did we find it?',
          solution: 'Because it is the leftmost node in the right subtree — if it had a left child, that child would be smaller!',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-8',
          question: 'When deleting a BST node with two children, what replaces its value?',
          options: [
            'Always its left child',
            'The In-order Successor (minimum of right subtree) or In-order Predecessor',
            'The maximum of the right subtree',
            'Any leaf node',
          ],
          correctIndex: 1,
          explanation: 'Both the in-order successor and in-order predecessor sit strictly between the left and right subtrees.',
        },
      ],
    },
  },
  {
    id: 'merge-sort',
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'Merge Sort',
    shortTitle: 'Merge Sort',
    subtopics: ['Divide & Conquer', 'Recursive Splitting', 'Linear Merging', 'Guaranteed O(n log n)'],
    learningObjectives: [
      'Watch Merge Sort recursively divide the array into halves and merge sorted subarrays.',
      'Understand why Merge Sort guarantees O(n log n) even in the worst case.',
    ],
    visualizerKind: 'sorting',
    visualizerPreset: 'merge',
    estimatedMinutes: 15,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Merge Sort is a classic Divide-and-Conquer sorting algorithm that splits the array in half recursively until size 1, then merges sorted halves back together.',
      whyNeedIt:
        'Unlike Quick Sort, Merge Sort guarantees O(n log n) worst-case performance and is naturally stable, making it ideal for linked lists and external sorting.',
      realWorldAnalogy:
        'Sorting 1,000 exam papers by splitting the stack in half between two friends, letting each sort their half, and then zipping the two sorted stacks together.',
      howItWorks: [
        'Divide: find mid = left + (right - left) / 2.',
        'Conquer: recursively sort [left..mid] and [mid+1..right].',
        'Combine: merge the two sorted halves using a temporary buffer.',
      ],
      algorithmSteps: [
        'If left >= right, return (base case: 1 element).',
        'mid = left + (right - left) / 2.',
        'mergeSort(arr, left, mid); mergeSort(arr, mid + 1, right).',
        'merge(arr, left, mid, right).',
      ],
      cppCode: `#include <iostream>
#include <vector>
using namespace std;

void mergeVec(vector<int>& a, int l, int m, int r) {
    vector<int> tmp;
    int i = l, j = m + 1;
    while (i <= m && j <= r)
        tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= m) tmp.push_back(a[i++]);
    while (j <= r) tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); k++) a[l + k] = tmp[k];
}

void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    mergeVec(a, l, m, r);
}

int main() {
    vector<int> a = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(a, 0, (int)a.size() - 1);
    for (int x : a) cout << x << " ";
    cout << endl;
    return 0;
}`,
      cppInputOutput: {
        input: '{38, 27, 43, 3, 9, 82, 10}',
        output: '3 9 10 27 38 43 82',
      },
      timeComplexity: {
        best: 'O(n log n)',
        average: 'O(n log n)',
        worst: 'O(n log n)',
        explanation: 'log₂(n) recursion levels, each doing O(n) total merge work.',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Requires temporary array space of size n during merging.',
      },
      commonMistakes: [
        'Forgetting to copy merged elements back into original indices l + k.',
      ],
      importantObservations: [
        'Merge Sort is stable and immune to adversarial input orders.',
      ],
      practiceQuestions: [
        {
          id: 'p-4-9',
          question: 'Why does Merge Sort require O(n) extra space on arrays?',
          hint: 'Can two adjacent sorted halves easily be merged in-place without overwriting?',
          solution: 'Standard merging reads from both halves into a temporary array before copying back.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-9',
          question: 'What is the worst-case time complexity of Merge Sort?',
          options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
          correctIndex: 1,
          explanation: 'Every level always splits evenly into halves, guaranteeing O(n log n).',
        },
      ],
    },
  },
  {
    id: 'quick-sort',
    unitId: 'unit-4',
    unitNumber: 4,
    title: 'Quick Sort',
    shortTitle: 'Quick Sort',
    subtopics: ['Pivot Selection', 'Lomuto Partitioning', 'In-Place Divide & Conquer'],
    learningObjectives: [
      'Watch Quick Sort select a pivot, partition smaller elements left and larger right, and recurse.',
      'Understand average O(n log n) vs worst-case O(n²) pivot behavior.',
    ],
    visualizerKind: 'sorting',
    visualizerPreset: 'quick',
    estimatedMinutes: 15,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Quick Sort is an in-place Divide-and-Conquer sort that picks a pivot element, places all smaller items to its left and larger items to its right (partitioning), and recursively sorts both sides.',
      whyNeedIt:
        'Quick Sort has tiny constant factors, excellent cache locality, and O(log n) stack space, making it the fastest general-purpose sort in practice.',
      realWorldAnalogy:
        'Lining up students by picking one student (pivot) and asking everyone shorter to stand left and everyone taller to stand right — that pivot is now in their exact final spot!',
      howItWorks: [
        'Choose pivot (e.g., last element arr[high]).',
        'Maintain boundary i for elements <= pivot; scan j from low to high-1.',
        'If arr[j] <= pivot, increment i and swap arr[i], arr[j].',
        'Swap pivot into arr[i + 1] — pivot is now permanently sorted!',
        'Recurse on [low..p-1] and [p+1..high].',
      ],
      algorithmSteps: [
        'If low < high:',
        '  p = partition(arr, low, high).',
        '  quickSort(arr, low, p - 1).',
        '  quickSort(arr, p + 1, high).',
      ],
      cppCode: `#include <iostream>
#include <utility>
using namespace std;

int partition(int arr[], int low, int high) {
    int pivot = arr[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) swap(arr[++i], arr[j]);
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int p = partition(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }
}

int main() {
    int arr[] = {10, 80, 30, 90, 40, 50, 70};
    quickSort(arr, 0, 6);
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
      cppInputOutput: {
        input: '{10, 80, 30, 90, 40, 50, 70}',
        output: '10 30 40 50 70 80 90',
      },
      timeComplexity: {
        best: 'O(n log n)',
        average: 'O(n log n)',
        worst: 'O(n²)',
        explanation: 'Balanced pivots give O(n log n); consistently picking the min/max as pivot on sorted arrays gives O(n²).',
      },
      spaceComplexity: {
        auxiliary: 'O(log n) average / O(n) worst',
        explanation: 'Sorts in-place without an auxiliary array; only recursion stack space is used.',
      },
      commonMistakes: [
        'Including the pivot index p itself in the recursive calls (must use p - 1 and p + 1!).',
      ],
      importantObservations: [
        'Randomized pivot selection or median-of-three avoids the O(n²) sorted-array trap.',
      ],
      practiceQuestions: [
        {
          id: 'p-4-10',
          question: 'When does Lomuto Quick Sort hit its O(n²) worst case?',
          hint: 'Think about last-element pivot on an already sorted array.',
          solution: 'When the pivot is always the smallest or largest element, creating splits of size 0 and n-1.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-10',
          question: 'After partition() finishes in Quick Sort, what is guaranteed about the pivot?',
          options: [
            'It is at index 0',
            'It is in its final sorted position',
            'It is the array median',
            'All elements are sorted',
          ],
          correctIndex: 1,
          explanation: 'Every element left of the pivot is <= pivot and every element right is > pivot.',
        },
      ],
    },
  },
];
