import { TopicDefinition } from '../../types/syllabus';

export const UNIT2_TOPICS: TopicDefinition[] = [
  {
    id: 'linked-list-intro-memory',
    unitId: 'unit-2',
    unitNumber: 2,
    title: 'Introduction, Memory Representation & Dynamic Allocation',
    shortTitle: 'Intro & Memory Allocation',
    subtopics: ['Non-Contiguous Nodes', 'Data & Next Fields', 'Heap Allocation (new)', 'NULL Terminator'],
    learningObjectives: [
      'Contrast scattered heap nodes with contiguous arrays.',
      'Understand node structure [data | next] and dynamic allocation.',
    ],
    visualizerKind: 'linked-list',
    visualizerPreset: 'singly-memory',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'A Linked List is a linear collection of nodes where each node lives anywhere in heap memory and stores its data plus a pointer (address) to the next node.',
      whyNeedIt:
        'Arrays require contiguous RAM and expensive shifting for middle insertions. Linked lists allocate nodes on demand and rewire pointers in O(1) once positioned.',
      realWorldAnalogy:
        'A treasure hunt where each clue holds a prize (data) and the secret address of the next clue (next pointer), ending when a clue says NULL.',
      howItWorks: [
        'Each Node contains two fields: data and next*.',
        'A special HEAD pointer remembers the address of the first node.',
        'Dynamic allocation (new Node) requests a fresh block from the heap at runtime.',
        'The final node points to nullptr (NULL), marking the end of the list.',
      ],
      algorithmSteps: [
        'Define struct Node { int data; Node* next; }.',
        'Allocate nodes dynamically on the heap using new Node(val).',
        'Link nodeA->next = nodeB.',
        'Set lastNode->next = nullptr.',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

int main() {
    Node* head = new Node(10);      // Dynamic heap allocation
    head->next = new Node(20);
    head->next->next = new Node(30);
    cout << "Head=" << head->data << " -> " << head->next->data << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Allocated nodes 10, 20, 30',
        output: 'Head=10 -> 20',
      },
      timeComplexity: {
        best: 'O(1) node creation',
        average: 'O(n) access by index',
        worst: 'O(n) access by index',
        explanation: 'Allocating one node is O(1), but reaching the k-th node requires following k pointers.',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Each node stores both its payload and a pointer address.',
      },
      commonMistakes: [
        'Losing the head pointer before freeing or linking nodes (memory leak!).',
        'Dereferencing a nullptr pointer (segmentation fault).',
      ],
      importantObservations: [
        'Notice in the 3D scene how node addresses (e.g., 0x20A4, 0x3F10) are non-sequential!',
      ],
      practiceQuestions: [
        {
          id: 'p-2-1',
          question: 'Why does a linked list not support O(1) random access like arr[5]?',
          hint: 'Think about how addresses are laid out.',
          solution: 'Nodes are scattered in heap memory, so you cannot calculate the 5th address with BA + 5*W; you must follow pointers.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-1',
          question: 'What does the next pointer of the last node in a standard singly linked list hold?',
          options: ['Address of head', '0 / nullptr', 'Its own address', 'Random garbage'],
          correctIndex: 1,
          explanation: 'nullptr (NULL) signals the end of a grounded singly linked list.',
        },
      ],
    },
  },
  {
    id: 'singly-linked-list-traversal',
    unitId: 'unit-2',
    unitNumber: 2,
    title: 'Singly Linked List Traversal',
    shortTitle: 'Singly List Traversal',
    subtopics: ['Temporary Pointer (curr)', 'Following next Links', 'Searching & Counting'],
    learningObjectives: [
      'Walk a singly linked list using a temporary curr pointer without moving HEAD.',
      'Detect the end condition curr != nullptr.',
    ],
    visualizerKind: 'linked-list',
    visualizerPreset: 'singly-traversal',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Traversing a linked list means starting a temporary pointer curr at HEAD and advancing curr = curr->next until curr becomes nullptr.',
      whyNeedIt:
        'Printing, counting nodes, searching for a key, or finding the tail all rely on traversal.',
      realWorldAnalogy:
        'Walking from train car to train car using a guide lantern (curr) while leaving the station sign (HEAD) anchored at car #1.',
      howItWorks: [
        'Never move HEAD directly during traversal — copy HEAD into curr.',
        'While curr != nullptr, read curr->data.',
        'Advance curr = curr->next.',
      ],
      algorithmSteps: [
        'Set Node* curr = head.',
        'While curr != nullptr:',
        '  Process curr->data.',
        '  Set curr = curr->next.',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int v) : data(v), next(nullptr) {}
};

void traverse(Node* head) {
    Node* curr = head;
    while (curr != nullptr) {
        cout << curr->data << " -> ";
        curr = curr->next;
    }
    cout << "NULL\\n";
}

int main() {
    Node* head = new Node(15);
    head->next = new Node(28);
    head->next->next = new Node(42);
    traverse(head);
    return 0;
}`,
      cppInputOutput: {
        input: 'List: 15 -> 28 -> 42',
        output: '15 -> 28 -> 42 -> NULL',
      },
      timeComplexity: {
        best: 'O(n)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Every node is visited once in sequence.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Uses a single temporary pointer curr.',
      },
      commonMistakes: [
        'Advancing head = head->next directly, which destroys access to the beginning of the list!',
      ],
      importantObservations: [
        'Always verify curr != nullptr before reading curr->data.',
      ],
      practiceQuestions: [
        {
          id: 'p-2-2',
          question: 'What happens if the while condition is while(curr->next != nullptr) instead of while(curr != nullptr)?',
          hint: 'Trace the last node.',
          solution: 'It stops at the last node without processing it, and crashes if head is nullptr.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-2',
          question: 'Why should we use a temporary pointer curr instead of advancing head during traversal?',
          options: [
            'curr is faster than head',
            'Advancing head loses the reference to the start of the list',
            'C++ forbids modifying head',
            'It reduces time complexity to O(1)',
          ],
          correctIndex: 1,
          explanation: 'If head moves to nullptr, the entire list becomes unreachable.',
        },
      ],
    },
  },
  {
    id: 'singly-linked-list-insertion',
    unitId: 'unit-2',
    unitNumber: 2,
    title: 'Linked List Insertion',
    shortTitle: 'Singly List Insertion',
    subtopics: ['Insert at Beginning', 'Insert at End', 'Insert at Specific Position', 'Pointer Rewiring Order'],
    learningObjectives: [
      'Insert at the head in O(1) time without shifting elements.',
      'Insert at the tail or specific position by safely linking newNode->next BEFORE breaking the chain.',
    ],
    visualizerKind: 'linked-list',
    visualizerPreset: 'singly-insert',
    estimatedMinutes: 14,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Linked List Insertion allocates a new node and rewires pointers to place it at the beginning, end, or any middle position.',
      whyNeedIt:
        'Unlike arrays, inserting at the front of a linked list takes O(1) time with zero element shifting.',
      realWorldAnalogy:
        'Coupling a new train car in the middle: hook the new car to the car behind it BEFORE uncoupling the front car, so the rear half doesn’t roll away!',
      howItWorks: [
        'At Beginning: newNode->next = head; head = newNode.',
        'At End: walk to tail (curr->next == nullptr), then curr->next = newNode.',
        'At Position pos: walk to node at pos-1 (prev), set newNode->next = prev->next, then prev->next = newNode.',
      ],
      algorithmSteps: [
        'Allocate newNode with target value.',
        'If inserting at pos == 0: newNode->next = head; head = newNode.',
        'Else traverse prev to index pos - 1.',
        'Link newNode->next = prev->next FIRST.',
        'Link prev->next = newNode SECOND.',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int v) : data(v), next(nullptr) {}
};

void insertAtPos(Node*& head, int pos, int val) {
    Node* newNode = new Node(val);
    if (pos == 0 || head == nullptr) {
        newNode->next = head;
        head = newNode;
        return;
    }
    Node* prev = head;
    for (int i = 0; i < pos - 1 && prev->next != nullptr; i++)
        prev = prev->next;
    newNode->next = prev->next; // Step 1: preserve rest of list
    prev->next = newNode;       // Step 2: attach newNode
}

int main() {
    Node* head = new Node(10);
    head->next = new Node(30);
    insertAtPos(head, 1, 20);
    return 0;
}`,
      cppInputOutput: {
        input: '10 -> 30, insert 20 at pos 1',
        output: '10 -> 20 -> 30 -> NULL',
      },
      timeComplexity: {
        best: 'O(1) at head',
        average: 'O(n)',
        worst: 'O(n) at end/position',
        explanation: 'Head insertion is O(1); middle/tail insertion without a tail pointer traverses up to n nodes.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Only one new node and a temporary pointer are used.',
      },
      commonMistakes: [
        'Reversing the two pointer lines: setting prev->next = newNode first loses prev->next!',
      ],
      importantObservations: [
        'Order matters: connect the outgoing pointer of the new node before updating the predecessor.',
      ],
      practiceQuestions: [
        {
          id: 'p-2-3',
          question: 'How can insertion at the end become O(1)?',
          hint: 'What extra pointer can the list maintain?',
          solution: 'By maintaining a tail pointer alongside head, so tail->next = newNode; tail = newNode runs in O(1).',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-3',
          question: 'When inserting newNode after prev, which pointer assignment MUST happen first?',
          options: [
            'prev->next = newNode',
            'newNode->next = prev->next',
            'head = newNode',
            'delete prev->next',
          ],
          correctIndex: 1,
          explanation: 'Connecting newNode->next = prev->next first prevents losing the remainder of the list.',
        },
      ],
    },
  },
  {
    id: 'singly-linked-list-deletion',
    unitId: 'unit-2',
    unitNumber: 2,
    title: 'Linked List Deletion',
    shortTitle: 'Singly List Deletion',
    subtopics: ['Delete Head', 'Delete Middle/Tail', 'Freeing Heap Memory', 'Underflow Check'],
    learningObjectives: [
      'Bypass a deleted node by rewiring prev->next = target->next.',
      'Properly delete/free the removed node to avoid memory leaks.',
    ],
    visualizerKind: 'linked-list',
    visualizerPreset: 'singly-delete',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Linked List Deletion unlinks a node from the chain and frees its heap memory back to the system.',
      whyNeedIt:
        'Removing expired items or completed tasks keeps dynamic structures lean without shifting elements.',
      realWorldAnalogy:
        'Uncoupling a middle train car and connecting the front car directly to the car behind the removed one.',
      howItWorks: [
        'If list is empty (head == nullptr), report Underflow.',
        'If deleting head: save temp = head, move head = head->next, delete temp.',
        'If deleting node at pos: locate prev (pos - 1), save target = prev->next, set prev->next = target->next, delete target.',
      ],
      algorithmSteps: [
        'Check if head == nullptr (Underflow).',
        'If pos == 0: temp = head; head = head->next; delete temp.',
        'Else move prev to pos - 1.',
        'Set target = prev->next; prev->next = target->next.',
        'Delete target.',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int v) : data(v), next(nullptr) {}
};

void deleteAtPos(Node*& head, int pos) {
    if (!head) return;
    if (pos == 0) {
        Node* temp = head;
        head = head->next;
        delete temp;
        return;
    }
    Node* prev = head;
    for (int i = 0; i < pos - 1 && prev->next; i++)
        prev = prev->next;
    if (!prev->next) return;
    Node* target = prev->next;
    prev->next = target->next;
    delete target;
}

int main() {
    Node* h = new Node(10); h->next = new Node(20); h->next->next = new Node(30);
    deleteAtPos(h, 1);
    return 0;
}`,
      cppInputOutput: {
        input: '10 -> 20 -> 30, delete pos 1',
        output: '10 -> 30 -> NULL',
      },
      timeComplexity: {
        best: 'O(1) at head',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Head deletion is O(1); finding node at position pos takes O(pos) traversal.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Uses only prev and target pointers.',
      },
      commonMistakes: [
        'Forgetting delete target in C++, leaking heap memory.',
        'Calling prev->next = prev->next->next without saving target first.',
      ],
      importantObservations: [
        'To delete a node in a singly linked list, you always need a pointer to its predecessor (prev).',
      ],
      practiceQuestions: [
        {
          id: 'p-2-4',
          question: 'Why must we save Node* target = prev->next before doing prev->next = target->next?',
          hint: 'How else can you call delete on the removed node?',
          solution: 'Once prev->next is overwritten, you lose the address of the removed node and cannot delete it.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-4',
          question: 'What is the time complexity to delete the first node (head) of a singly linked list?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          correctIndex: 0,
          explanation: 'We only move head = head->next and free the old head in constant time.',
        },
      ],
    },
  },
  {
    id: 'header-linked-lists',
    unitId: 'unit-2',
    unitNumber: 2,
    title: 'Header Linked Lists: Grounded and Circular',
    shortTitle: 'Header Linked Lists',
    subtopics: ['Sentinel Header Node', 'Grounded Header List', 'Circular Header List', 'Metadata Storage'],
    learningObjectives: [
      'Understand the role of a special dummy/metadata Header node at the start.',
      'Distinguish Grounded Header Lists (last->next = NULL) from Circular Header Lists (last->next = header).',
    ],
    visualizerKind: 'linked-list',
    visualizerPreset: 'header-circular',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'A Header Linked List always keeps a dedicated Header (sentinel) node at the very beginning, which can store list metadata (like node count) and eliminates special-case empty-list pointer bugs.',
      whyNeedIt:
        'In standard lists, inserting or deleting at position 0 requires updating head itself. With a header node, every data node sits after a real predecessor!',
      realWorldAnalogy:
        'An engine locomotive permanently attached to the front of a train: even with 0 passenger cars, the locomotive (Header) is always present.',
      howItWorks: [
        'Grounded Header List: header->next points to the first data node, and the last data node points to NULL.',
        'Circular Header List: header->next points to the first data node, and the last data node points back to the HEADER node.',
        'Empty circular header list: header->next == header.',
      ],
      algorithmSteps: [
        'Create header = new Node(0) (stores count or dummy value).',
        'For grounded: set last->next = nullptr.',
        'For circular: set last->next = header.',
        'Traverse starting at curr = header->next until curr == nullptr (grounded) or curr == header (circular).',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int v) : data(v), next(nullptr) {}
};

// Circular Header Linked List traversal
void printCircularHeader(Node* header) {
    Node* curr = header->next;
    while (curr != header) {
        cout << curr->data << " -> ";
        curr = curr->next;
    }
    cout << "(back to HEADER)\\n";
}

int main() {
    Node* header = new Node(2); // Metadata: count = 2
    Node* n1 = new Node(10);
    Node* n2 = new Node(20);
    header->next = n1; n1->next = n2; n2->next = header;
    printCircularHeader(header);
    return 0;
}`,
      cppInputOutput: {
        input: 'Header(count=2) -> 10 -> 20 -> Header',
        output: '10 -> 20 -> (back to HEADER)',
      },
      timeComplexity: {
        best: 'O(1) insert after header',
        average: 'O(n) traversal',
        worst: 'O(n) traversal',
        explanation: 'Traversal visits every data node once before stopping at NULL or header.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Only one extra sentinel header node for the entire list.',
      },
      commonMistakes: [
        'Traversing a circular header list with while (curr != nullptr) — this causes an infinite loop!',
      ],
      importantObservations: [
        'Switch between Grounded Header and Circular Header modes inside the 3D visualizer!',
      ],
      practiceQuestions: [
        {
          id: 'p-2-5',
          question: 'What is the stopping condition when traversing a Circular Header Linked List?',
          hint: 'Where does the last node point?',
          solution: 'Stop when curr == header.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-5',
          question: 'In an empty Circular Header Linked List, what does header->next point to?',
          options: ['nullptr', 'header itself', 'garbage address', 'head->next->next'],
          correctIndex: 1,
          explanation: 'In a circular header list with 0 data nodes, header->next loops back to header.',
        },
      ],
    },
  },
  {
    id: 'two-way-linked-lists',
    unitId: 'unit-2',
    unitNumber: 2,
    title: 'Two-Way (Doubly) Linked Lists & Operations',
    shortTitle: 'Two-Way (Doubly) Lists',
    subtopics: ['prev & next Pointers', 'Forward & Backward Traversal', 'Insertion & Deletion in Doubly Lists'],
    learningObjectives: [
      'Visualize nodes with three compartments: [prev | data | next].',
      'Perform forward and backward traversal, insertion, and deletion with 4-pointer updates.',
    ],
    visualizerKind: 'linked-list',
    visualizerPreset: 'doubly',
    estimatedMinutes: 15,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'A Two-Way (Doubly) Linked List stores two pointers in every node: prev (pointing to the previous node) and next (pointing to the next node).',
      whyNeedIt:
        'Singly linked lists can only move forward. Doubly linked lists let you move backward, delete a given node in O(1) without searching for prev, and power browser Back/Forward history.',
      realWorldAnalogy:
        'A browser history tab: each page knows both the page you came from (Back / prev) and the page you went to (Forward / next).',
      howItWorks: [
        'Head’s prev is nullptr; Tail’s next is nullptr.',
        'Forward traversal follows curr = curr->next from head.',
        'Backward traversal follows curr = curr->prev from tail.',
        'Inserting between A and B updates 4 links: new->next=B, new->prev=A, A->next=new, B->prev=new.',
      ],
      algorithmSteps: [
        'To insert newNode after node A (before B = A->next):',
        '  newNode->prev = A; newNode->next = B.',
        '  A->next = newNode.',
        '  If B != nullptr, B->prev = newNode.',
        'To delete node X: X->prev->next = X->next and X->next->prev = X->prev.',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct DNode {
    int data;
    DNode *prev, *next;
    DNode(int v) : data(v), prev(nullptr), next(nullptr) {}
};

void insertAfter(DNode* A, int val) {
    if (!A) return;
    DNode* B = A->next;
    DNode* newNode = new DNode(val);
    newNode->prev = A;
    newNode->next = B;
    A->next = newNode;
    if (B) B->prev = newNode;
}

int main() {
    DNode* n1 = new DNode(10);
    DNode* n2 = new DNode(30);
    n1->next = n2; n2->prev = n1;
    insertAfter(n1, 20);
    // Backward from n2: 30 -> 20 -> 10
    for (DNode* c = n2; c; c = c->prev) cout << c->data << " ";
    return 0;
}`,
      cppInputOutput: {
        input: '10 <-> 30, insertAfter(10, 20)',
        output: 'Backward: 30 20 10',
      },
      timeComplexity: {
        best: 'O(1) insert/delete given node',
        average: 'O(n) search',
        worst: 'O(n) search',
        explanation: 'Deleting a known node pointer X is O(1) since X->prev is directly available.',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Each node stores an extra prev pointer compared to singly linked lists.',
      },
      commonMistakes: [
        'Updating A->next before saving B = A->next, or forgetting the null check on B->prev when inserting at the tail.',
      ],
      importantObservations: [
        'Doubly linked lists trade one extra pointer per node for effortless bidirectional traversal and O(1) node deletion.',
      ],
      practiceQuestions: [
        {
          id: 'p-2-6',
          question: 'How many pointer fields change when inserting a new node into the middle of a doubly linked list?',
          hint: 'Count outgoing links of newNode plus incoming links from A and B.',
          solution: '4 pointer assignments: newNode->prev, newNode->next, A->next, and B->prev.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-6',
          question: 'What is the main advantage of a Doubly Linked List over a Singly Linked List when given a direct pointer to a node X to delete?',
          options: [
            'Uses less memory per node',
            'Can delete X in O(1) without traversing from head to find predecessor',
            'Supports O(1) binary search',
            'Never uses nullptr',
          ],
          correctIndex: 1,
          explanation: 'X->prev directly gives the predecessor, avoiding an O(n) scan from head.',
        },
      ],
    },
  },
];
