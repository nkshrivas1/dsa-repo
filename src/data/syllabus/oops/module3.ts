import { TopicDefinition } from '../../../types/syllabus';
import { makeOopTopic } from './factory';

export const OOPS_MODULE3_TOPICS: TopicDefinition[] = [
  makeOopTopic({
    id: 'oop-void-pointer',
    moduleNumber: 3,
    title: 'Void Pointer',
    shortTitle: 'Void Pointer (void*)',
    difficulty: 'Intermediate',
    estimatedMinutes: 18,
    subtopics: ['Generic void*', 'static_cast Before Dereference', 'No Direct Arithmetic'],
    learningObjectives: [
      'Hold addresses of any data type inside a generic `void*` pointer.',
      'Cast a `void*` safely back to its concrete pointer type before dereferencing.',
    ],
    whatIsIt:
      'A `void*` pointer is a generic untyped pointer capable of storing the memory address of an object of any data type.',
    definition:
      'Declared as `void* ptr;`, a void pointer holds a raw address without type-size metadata, requiring an explicit cast (`static_cast<T*>(ptr)`) before dereferencing or pointer arithmetic.',
    whyNeedIt:
      'Low-level memory allocators (`malloc`, `memcpy`), OS callbacks, and polymorphic C APIs pass raw addresses whose concrete type is known only at the caller/callback.',
    detailedExplanation: [
      'Because the compiler does not know `sizeof(*ptr)` for `void*`, writing `*vp` or `vp++` directly is illegal in standard C++.',
      'Always cast `void*` back to the EXACT original type (`static_cast<int*>(vp)`) to avoid strict-aliasing errors.',
    ],
    syntax: `int x = 42;
void* gp = &x;
int* ip = static_cast<int*>(gp);
cout << *ip;`,
    workingPrinciple: [
      'Stores pure memory address bits (`0x1000`).',
      'Explicit cast restores element width so `*ip` reads 4 bytes as an `int`.',
    ],
    realWorldAnalogy:
      'A blank shipping label showing only a warehouse locker number (`0x1000`)—until you check what kind of package is inside, you can’t unpack it properly.',
    diagramNote: 'void* gp -> cast<int*> -> Target int box (42 @ 0x1000).',
    algorithmSteps: ['Store `&x` inside `void* gp`.', 'Cast back to `int* ip`.', 'Dereference `*ip` safely.'],
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int val = 75;
    void* gp = &val;
    int* ip = static_cast<int*>(gp);
    cout << "Unboxed via void*: " << *ip << endl;
    return 0;
}`,
    cppInputOutput: { input: 'val=75', output: 'Unboxed via void*: 75' },
    codeExplanations: [
      { statement: 'void* gp = &val;', detail: 'Accepts address of any non-const type without cast.' },
      { statement: 'static_cast<int*>(gp)', detail: 'Restores int type info required for safe dereferencing.' },
    ],
    dryRun: {
      sampleInput: 'val=75',
      steps: [
        { step: '1', variables: 'gp=0x1000', state: 'Untyped Addr', note: 'gp stores &val cleanly' },
        { step: '2', variables: '*ip=75', state: 'Cast & Read', note: 'Dereferences 4-byte int -> 75' },
      ],
      finalOutput: 'Unboxed via void*: 75',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Type casts are compile-time annotations.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'All object pointers occupy identical word size (4B/8B).' },
    commonMistakes: ['Writing `*vp` or `vp++` directly on a `void*` without casting first.'],
    interviewQuestions: [
      { question: 'Why cannot you perform pointer arithmetic directly on `void*` in standard C++?', answer: 'Pointer arithmetic scales by `sizeof(T)`, which is undefined for incomplete type `void`.' },
    ],
    mcq: [
      {
        id: 'mcq-vp-1',
        question: 'Before dereferencing `void* ptr` pointing to a double, what must you do?',
        options: ['Write `*ptr` directly', 'Cast to `double*` first', 'Add 8 to `ptr`', 'Use `&ptr`'],
        correctIndex: 1,
        explanation: 'Standard C++ forbids dereferencing `void*` until cast back to a complete pointer type.',
      },
    ],
    practicePrompts: [
      { id: 'pp-vp-1', question: 'Write `void printValue(void* p, char tag)` handling `' + "'i'" + '` (int) and `' + "'d'" + '` (double).', hint: 'Switch on `tag` and `static_cast` accordingly.', solution: 'Cast to `int*` for \'i\' and `double*` for \'d\'.' },
    ],
    revisionNotes: ['`void*` holds any address; MUST cast back to exact type before dereferencing.'],
  }),

  makeOopTopic({
    id: 'oop-pointer-arithmetic',
    moduleNumber: 3,
    title: 'Pointer Arithmetic',
    shortTitle: 'Pointer Arithmetic',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    visualizerKind: 'array',
    subtopics: ['Scaled Stepping p + k', 'p++ / p--', 'Pointer Difference p2 - p1'],
    learningObjectives: [
      'Compute byte offset changes `p + k = base + k * sizeof(T)`.',
      'Calculate element distance between two pointers into the same array.',
    ],
    whatIsIt:
      'Pointer arithmetic performs scaled addition, subtraction, and comparison on memory addresses based on the byte size of the pointed-to type.',
    definition:
      'Adding integer `k` to `T* p` advances the address by `k * sizeof(T)` bytes; subtracting two pointers `p2 - p1` in the same array yields the element count difference.',
    whyNeedIt:
      'Contiguous arrays, C strings, and STL `vector` iterators traverse memory sequentially in `O(1)` using scaled pointer increments.',
    detailedExplanation: [
      'For `int arr[4]` starting at `0x1000`, `arr + 1` points to `0x1004` (+4 bytes), NOT `0x1001`!',
      'Valid pointer operations: `p + n`, `p - n`, `p++`, `p--`, `p2 - p1`, and relational comparisons within the same array.',
      'Multiplying or adding two pointers (`p1 + p2`) is meaningless and forbidden.',
    ],
    syntax: `int arr[4] = {14, 27, 35, 42};
int* p = arr;
cout << *(p + 2); // jumps 2 * 4 = 8 bytes -> 35`,
    workingPrinciple: [
      'Compiler multiplies offset integer `k` by `sizeof(*p)` automatically.',
    ],
    realWorldAnalogy:
      'Asking a hotel concierge for "3 doors down" moves across whole rooms (each 4 meters wide), not 3 millimeters.',
    diagramNote: 'Contiguous int blocks 0x1000, 0x1004, 0x1008, 0x100C stepped via p++.',
    algorithmSteps: ['Set pointer p = arr.', 'Increment p sequentially.', 'Observe values at each offset.'],
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int arr[4] = {14, 27, 35, 42};
    int* p = arr;
    for (int i = 0; i < 4; i++) {
        cout << "*(p+" << i << ")=" << *(p + i) << " ";
    }
    cout << endl;
    return 0;
}`,
    cppInputOutput: { input: 'arr = {14, 27, 35, 42}', output: '*(p+0)=14 *(p+1)=27 *(p+2)=35 *(p+3)=42' },
    codeExplanations: [
      { statement: '*(p + i)', detail: 'Offsets address by i * sizeof(int) bytes and dereferences element.' },
    ],
    dryRun: {
      sampleInput: 'arr={14,27,35,42}',
      steps: [
        { step: '1', variables: 'i=0, *(p+0)=14', state: 'Base', note: 'Reads element 0 at 0x1000' },
        { step: '2', variables: 'i=2, *(p+2)=35', state: '+8 Bytes', note: 'Reads element 2 at 0x1008' },
      ],
      finalOutput: '*(p+0)=14 *(p+1)=27 *(p+2)=35 *(p+3)=42',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Scaled address calculation compiles to single CPU LEA/ADD instruction.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Single pointer register.' },
    commonMistakes: ['Walking past `arr + n` and dereferencing out-of-bounds memory (one-past-end pointer `arr + n` may only be compared, never dereferenced).'],
    interviewQuestions: [
      { question: 'If `double* p = (double*)0x2000` (sizeof double = 8), what address is `p + 3`?', answer: '0x2000 + 3 * 8 = 0x2018.' },
    ],
    mcq: [
      {
        id: 'mcq-pa-1',
        question: 'If `int* p` points to index 1 of `int a[5]` and `q` points to index 4, what is `q - p`?',
        options: ['12', '3', '5', 'Compile Error'],
        correctIndex: 1,
        explanation: 'Pointer subtraction divides byte difference by `sizeof(int)`, returning index distance (4 - 1 = 3).',
      },
    ],
    practicePrompts: [
      { id: 'pp-pa-1', question: 'Compute array length using pointer subtraction `end - start`.', hint: '`(arr + 4) - arr` yields 4.', solution: 'int n = (&arr[4]) - arr;' },
    ],
    revisionNotes: ['`p + k` advances by `k * sizeof(T)` bytes; `q - p` yields element count difference.'],
  }),

  makeOopTopic({
    id: 'oop-pointer-to-pointer',
    moduleNumber: 3,
    title: 'Pointer to Pointer',
    shortTitle: 'Double Pointer (**pp)',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['Double Indirection **', 'Modifying Caller Pointer', '2D Jagged Arrays'],
    learningObjectives: [
      'Trace two-step dereferencing from `T** pp` -> `*pp` -> `**pp`.',
      'Pass `Node** head` or `Node*& head` to mutate where a caller’s pointer points.',
    ],
    whatIsIt:
      'A pointer to a pointer (`T** pp`) stores the memory address of another pointer variable (`T* p`), enabling multi-level indirection.',
    definition:
      '`int** pp = &p;` establishes a chain `pp -> p -> x`, where `*pp` yields `p` and `**pp` yields `x`.',
    whyNeedIt:
      'Essential when a function needs to re-point a caller’s pointer (like inserting a new head node in C-style linked lists) or allocate dynamic 2D row arrays (`int** grid`).',
    detailedExplanation: [
      'A single pointer `T* p` passes a copy of the address inside `p`—changing `p = nullptr` inside a callee wouldn’t update caller’s `p`.',
      'Passing `T** pp = &p` lets the callee update `*pp` (rewiring caller’s `p`). In C++, reference-to-pointer `T*&` achieves this even more cleanly.',
    ],
    syntax: `int x = 50;
int* p = &x;
int** pp = &p;
cout << **pp; // 50`,
    workingPrinciple: ['First dereference `*pp` fetches address stored in `p`; second `**pp` reads value in `x`.'],
    realWorldAnalogy: 'A treasure map pointing to a locker (`pp`) that holds another keycard (`p`) opening the safe with gold (`x`).',
    diagramNote: 'pp (0x3000) -> p (0x2000) -> x (50 @ 0x1000).',
    algorithmSteps: ['Initialize x=50, p=&x, pp=&p.', 'Mutate **pp = 99.', 'Verify x updates to 99.'],
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int x = 50;
    int* p = &x;
    int** pp = &p;
    **pp = 99;
    cout << "x=" << x << ", *p=" << *p << ", **pp=" << **pp << endl;
    return 0;
}`,
    cppInputOutput: { input: 'x=50, **pp=99', output: 'x=99, *p=99, **pp=99' },
    codeExplanations: [
      { statement: 'int** pp = &p;', detail: 'Stores the address of pointer `p` itself.' },
      { statement: '**pp = 99;', detail: 'Dereferences twice to write 99 into `x`.' },
    ],
    dryRun: {
      sampleInput: '**pp = 99',
      steps: [
        { step: '1', variables: 'p=&x, pp=&p', state: 'Linked', note: '2-hop indirection chain formed' },
        { step: '2', variables: 'x=99', state: 'Updated', note: '**pp modifies x cleanly' },
      ],
      finalOutput: 'x=99, *p=99, **pp=99',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Two memory load instructions.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'One extra pointer variable.' },
    commonMistakes: ['Confusing `*pp` (address of x) with `**pp` (value of x).'],
    interviewQuestions: [
      { question: 'In C++, what is often preferred over `Node** head` for updating a head pointer?', answer: 'A reference to pointer `Node*& head`, which gives safe syntax without manual `**`.' },
    ],
    mcq: [
      {
        id: 'mcq-pp-1',
        question: 'If `int x=10; int* p=&x; int** pp=&p;`, what does `*pp` evaluate to?',
        options: ['10', 'Address of x (same as p)', 'Address of pp', 'Compile error'],
        correctIndex: 1,
        explanation: 'Dereferencing `pp` once yields the contents of `p`, which is `&x`.',
      },
    ],
    practicePrompts: [
      { id: 'pp-pp-1', question: 'Write `void resetToNull(int** pp)` to safely reset caller’s pointer to `nullptr`.', hint: 'Assign `*pp = nullptr;`.', solution: 'Caller sees its pointer become nullptr safely.' },
    ],
    revisionNotes: ['`pp -> p -> x`: `&p` is `int**`, `*pp` is `int*`, `**pp` is `int`.'],
  }),

  makeOopTopic({
    id: 'oop-pointer-pitfalls',
    moduleNumber: 3,
    title: 'Possible Problems with Pointers: Dangling, Wild and Null Pointers',
    shortTitle: 'Dangling, Wild & Null Pointers',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    subtopics: ['Null Pointer nullptr', 'Wild (Uninitialized) Hazard', 'Dangling After delete', 'Safe Prevention'],
    learningObjectives: [
      'Distinguish Wild (uninitialized), Dangling (freed/dead target), and Null (`nullptr`) pointers.',
      'Prevent undefined behavior safely by always initializing to `nullptr`, null-checking, and resetting after `delete`.',
    ],
    whatIsIt:
      'Mismanaged raw pointers lead to three classic C++ defects: Wild pointers (uninitialized garbage), Dangling pointers (pointing to freed/out-of-scope memory), and Null pointer dereferences (`*nullptr`).',
    definition:
      'A Null pointer holds sentinel `nullptr`; a Wild pointer holds uninitialized garbage; a Dangling pointer retains an old address whose underlying memory has already been freed or popped.',
    whyNeedIt:
      'Dereferencing wild or dangling pointers causes silent memory corruption, security vulnerabilities, or random crashes—modern C++ eliminates them with safe disciplines and smart pointers.',
    detailedExplanation: [
      'Wild Pointer: `int* p;` left uninitialized points to random memory! Fix: ALWAYS write `int* p = nullptr;`.',
      'Dangling Pointer: Happens after `delete p;` or when returning `&localVar`. Fix: immediately reset `p = nullptr;` after `delete p;` and never return addresses of locals.',
      'Null Pointer Assignment: Always guard optional pointers with `if (p != nullptr)` before reading `*p`. Notice our example below checks safely and NEVER triggers undefined behavior.',
    ],
    syntax: `int* safe = nullptr;      // Never wild
int* dyn = new int(25);
delete dyn;
dyn = nullptr;            // Never dangling!`,
    workingPrinciple: [
      '`nullptr` marks a known empty sentinel address (`0x0`).',
      'Guarding `if (ptr != nullptr)` guarantees safe branching without crashes.',
    ],
    realWorldAnalogy:
      'A Wild pointer is an address scribbled randomly; a Dangling pointer is an address of a demolished building; `nullptr` is a clearly labeled "VACANT / NONE" tag.',
    diagramNote: 'Contrast safe nullptr vs Wild garbage warning vs safe reset `ptr = nullptr` after delete.',
    algorithmSteps: [
      'Initialize pointer safely to `nullptr`.',
      'Allocate valid integer, print, and delete.',
      'Reset pointer immediately to `nullptr` and check guard.',
    ],
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int* p = nullptr; // Safe initialization (never wild!)
    p = new int(42);
    cout << "Valid deref: " << *p << endl;
    delete p;
    p = nullptr;      // Safe reset (never dangling!)
    if (p == nullptr) cout << "Safely reset to nullptr!" << endl;
    return 0;
}`,
    cppInputOutput: { input: 'safe alloc -> free -> nullptr check', output: 'Valid deref: 42 | Safely reset to nullptr!' },
    codeExplanations: [
      { statement: 'int* p = nullptr;', detail: 'Eliminates uninitialized wild pointer state.' },
      { statement: 'delete p; p = nullptr;', detail: 'Releases heap memory AND clears stale address to prevent dangling use.' },
    ],
    dryRun: {
      sampleInput: 'p lifecycle',
      steps: [
        { step: '1', variables: 'p=nullptr', state: 'Initialized', note: 'Safe null sentinel' },
        { step: '2', variables: '*p=42', state: 'Valid Heap', note: 'Reads 42 safely' },
        { step: '3', variables: 'p=nullptr', state: 'Reset Safe', note: 'Delete followed immediately by p=nullptr' },
      ],
      finalOutput: 'Valid deref: 42 | Safely reset to nullptr!',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Null checks cost a single CPU test instruction.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Zero extra space for safe pointer discipline.' },
    commonMistakes: [
      'Calling `delete p;` twice without resetting `p = nullptr` (double free crash!).',
      'Using C `NULL` (`0`) instead of type-safe C++11 `nullptr`.',
    ],
    interviewQuestions: [
      { question: 'Why is `nullptr` better than `NULL` in C++11+?', answer: '`nullptr` has type `std::nullptr_t` and never accidentally converts to integer `0` in overloaded calls.' },
    ],
    mcq: [
      {
        id: 'mcq-pit-1',
        question: 'Which state describes a pointer that still holds the address of heap memory after `delete ptr;` was executed?',
        options: ['Null pointer', 'Void pointer', 'Dangling pointer', 'Smart pointer'],
        correctIndex: 2,
        explanation: 'Unless cleared to `nullptr`, a pointer to freed memory becomes a dangling pointer.',
      },
    ],
    practicePrompts: [
      { id: 'pp-pit-1', question: 'Why is calling `delete p;` safe when `p == nullptr`?', hint: 'The C++ standard specifies `delete nullptr` is a harmless no-op.', solution: 'Setting `p = nullptr` prevents double-free bugs cleanly.' },
    ],
    revisionNotes: [
      'Always init pointers to `nullptr`; always set `p = nullptr` after `delete p`.',
      'Better yet in modern C++: prefer `std::unique_ptr` over raw owning pointers.',
    ],
  }),

  makeOopTopic({
    id: 'oop-classes-with-pointers',
    moduleNumber: 3,
    title: 'Classes Containing Pointers',
    shortTitle: 'Classes with Pointer Members',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    subtopics: ['Pointer Fields', 'Dynamic Size Objects', 'Deep Ownership Responsibility'],
    learningObjectives: [
      'Encapsulate dynamically allocated arrays/resources inside a class via pointer data members.',
      'Manage allocation and cleanup consistently across constructor and destructor.',
    ],
    whatIsIt:
      'Classes containing pointer members store addresses to dynamically allocated heap buffers, allowing variable-sized resources whose lifetime outlives a single statement.',
    definition:
      'A class with a raw owning pointer member (e.g. `int* data;`) dynamically allocates memory on construction and releases it cleanly in its destructor.',
    whyNeedIt:
      'Real-world classes like custom strings, dynamic arrays (`vector`), and matrices cannot hardcode fixed array sizes at compile time.',
    detailedExplanation: [
      'Inside `sizeof(MyBuffer)`, only the fixed pointer (`8B`) + `size` (`4B`) sit inside the object; the actual buffer lives on the heap.',
      'Classes owning raw pointers MUST remember the Rule of Three (Destructor, Copy Constructor, Copy Assignment) or disable/manage copying cleanly!',
    ],
    syntax: `class IntBuffer {
    int* arr; int n;
public:
    IntBuffer(int sz) : arr(new int[sz]()), n(sz) {}
    ~IntBuffer() { delete[] arr; }
};`,
    workingPrinciple: [
      'Constructor allocates heap array via `new[]` and saves its base address in `arr`.',
      'Methods read/write `arr[idx]` seamlessly; destructor runs `delete[] arr` on scope exit.',
    ],
    realWorldAnalogy:
      'A small briefcase (the stack object) holding the key to a large rented warehouse unit (the dynamic heap buffer).',
    diagramNote: 'Stack object IntBuffer (arr -> 0x4000) owning dynamic heap array.',
    algorithmSteps: ['Allocate heap buffer in constructor.', 'Populate elements safely.', 'Clean up heap buffer on destruction.'],
    cppCode: `#include <iostream>
using namespace std;

class Buffer {
    int* ptr;
    int len;
public:
    Buffer(int n, int fill) : len(n) {
        ptr = new int[len];
        for (int i = 0; i < len; i++) ptr[i] = fill + i;
    }
    int at(int i) const { return ptr[i]; }
    ~Buffer() { delete[] ptr; }
};

int main() {
    Buffer buf(3, 10);
    cout << "Elements: " << buf.at(0) << " " << buf.at(1) << " " << buf.at(2) << endl;
    return 0;
}`,
    cppInputOutput: { input: 'n=3, fill=10', output: 'Elements: 10 11 12' },
    codeExplanations: [
      { statement: 'ptr = new int[len];', detail: 'Allocates runtime-sized array dynamically on heap.' },
      { statement: '~Buffer() { delete[] ptr; }', detail: 'Deterministically releases heap memory when object leaves scope.' },
    ],
    dryRun: {
      sampleInput: 'Buffer buf(3, 10)',
      steps: [
        { step: '1', variables: 'len=3, ptr=0x4000', state: 'Allocated', note: 'Heap array [10,11,12] initialized' },
        { step: '2', variables: 'at(0..2)', state: 'Read', note: 'Outputs 10 11 12 cleanly' },
      ],
      finalOutput: 'Elements: 10 11 12',
    },
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)', explanation: 'Linear in buffer size n during fill.' },
    spaceComplexity: { auxiliary: 'O(n)', explanation: 'Heap buffer scales linearly with n.' },
    commonMistakes: ['Using `delete ptr` instead of `delete[] ptr` for arrays, or forgetting deep copy constructors.'],
    interviewQuestions: [
      { question: 'What is the Rule of Three in C++?', answer: 'If a class needs a custom destructor, copy constructor, or copy assignment operator, it almost certainly needs all three.' },
    ],
    mcq: [
      {
        id: 'mcq-cp-1',
        question: 'Which operator MUST free memory allocated with `new int[10]`?',
        options: ['delete ptr;', 'delete[] ptr;', 'free(ptr);', 'clear(ptr);'],
        correctIndex: 1,
        explanation: 'Array allocations via `new[]` must always be paired with `delete[]`.',
      },
    ],
    practicePrompts: [
      { id: 'pp-cp-1', question: 'Why should `std::vector<int>` replace raw `new int[]` in production C++?', hint: 'Think about automatic Rule of Five safety.', solution: 'std::vector handles resizing, deep copies, moves, and RAII cleanup automatically.' },
    ],
    revisionNotes: ['Pair `new[]` strictly with `delete[]`; always apply Rule of Three/Five for raw owning pointers.'],
  }),

  makeOopTopic({
    id: 'oop-pointer-to-objects',
    moduleNumber: 3,
    title: 'Pointer to Objects',
    shortTitle: 'Pointer to Objects',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['Obj* ptr', 'Arrow Operator ->', 'Heap Object Creation'],
    learningObjectives: [
      'Create pointers referencing stack objects (`&obj`) or dynamically allocated heap objects (`new Obj`).',
      'Invoke methods cleanly through `ptr->method()`.',
    ],
    whatIsIt:
      'A pointer to an object holds the memory address of a class instance, allowing indirect access via the arrow operator `->` and dynamic heap allocation.',
    definition:
      '`ClassName* ptr = &obj;` or `ClassName* ptr = new ClassName();` stores an object’s address so members are accessed via `ptr->member`.',
    whyNeedIt:
      'Essential for linked structures (`Node*`), passing optional objects (`Student*`), and runtime polymorphism (`Base* ptr = new Derived()`).',
    detailedExplanation: [
      'Operator precedence catch: `*ptr.show()` fails because `.` binds tighter than `*`! Write either `(*ptr).show()` or cleanly `ptr->show()`.',
      'Remember to `delete ptr;` for every `new` allocation.',
    ],
    syntax: `Item box(50);
Item* p = &box;
p->display();`,
    workingPrinciple: ['`ptr->m()` adds member offset / passes `ptr` as `this` to `m()`.'],
    realWorldAnalogy: 'Holding a car key fob with the license plate address to unlock and start a car parked in Lot #40.',
    diagramNote: 'Item* p (0x2000) -> Item Object (0x1000).',
    algorithmSteps: ['Allocate Item via new.', 'Call display via p->.', 'Delete cleanly.'],
    cppCode: `#include <iostream>
using namespace std;

class Box {
    int vol;
public:
    Box(int v) : vol(v) {}
    void show() const { cout << "Box volume=" << vol << endl; }
};

int main() {
    Box* p = new Box(125);
    p->show();
    delete p;
    return 0;
}`,
    cppInputOutput: { input: 'new Box(125)', output: 'Box volume=125' },
    codeExplanations: [
      { statement: 'Box* p = new Box(125);', detail: 'Allocates Box on heap and constructs with 125.' },
      { statement: 'p->show();', detail: 'Calls member function through object pointer.' },
    ],
    dryRun: {
      sampleInput: 'Box(125)',
      steps: [
        { step: '1', variables: 'p=0x4000', state: 'Heap Constructed', note: 'Box(125) created' },
        { step: '2', variables: 'vol=125', state: 'Invoked ->', note: 'Prints Box volume=125' },
      ],
      finalOutput: 'Box volume=125',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Constant-time indirection.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Pointer takes 1 word on stack.' },
    commonMistakes: ['Writing `*p.show()` without parentheses instead of `p->show()`.'],
    interviewQuestions: [{ question: 'Why is `p->show()` preferred over `(*p).show()`?', answer: 'Same semantics, far cleaner readability, especially across chains like `head->next->data`.' }],
    mcq: [{ id: 'mcq-po-1', question: 'If `Student* ptr = new Student;`, which expression calls `grade()` properly?', options: ['ptr.grade()', '*ptr.grade()', 'ptr->grade()', 'ptr::grade()'], correctIndex: 2, explanation: 'Use `->` on object pointers.' }],
    practicePrompts: [{ id: 'pp-po-1', question: 'Rewrite `(*ptr).setScore(95)` using arrow syntax.', hint: 'Replace `(*ptr).` with `ptr->`.', solution: 'ptr->setScore(95);' }],
    revisionNotes: ['Use `ptr->member` on object pointers; pair `new` with `delete`.'],
  }),

  makeOopTopic({
    id: 'oop-this-pointer',
    moduleNumber: 3,
    title: 'this Pointer',
    shortTitle: 'this Pointer',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['Implicit Object Address', 'Disambiguating Shadowed Params', 'Method Chaining return *this'],
    learningObjectives: [
      'Use `this->field = field` to resolve parameter shadowing cleanly.',
      'Return `*this` by reference (`Class&`) to enable fluent method chaining.',
    ],
    whatIsIt:
      '`this` is an implicit constant pointer passed automatically to every non-static member function pointing to the object on which the method was invoked.',
    definition:
      'Inside class `T`, `this` has type `T* const` (or `const T* const` inside `const` methods) and evaluates to the caller object’s address.',
    whyNeedIt:
      'Allows member functions to distinguish member variables from same-named parameters, check self-assignment (`if (this == &other)`), and return `*this` for fluent chaining.',
    detailedExplanation: [
      'Every call `obj.setX(10)` secretly compiles as `T::setX(&obj, 10)`.',
      'Returning `*this` by reference (`Builder& add(int x) { val += x; return *this; }`) lets callers write `b.add(5).add(3)`.',
      'Static member functions do NOT have a `this` pointer.',
    ],
    syntax: `class Builder {
    int val;
public:
    Builder& set(int val) { this->val = val; return *this; }
    Builder& add(int x)   { val += x; return *this; }
};`,
    workingPrinciple: ['Compiler injects hidden first argument `T* const this` into non-static methods.'],
    realWorldAnalogy: 'A person saying "my ID" vs "your ID": "my" (`this->`) unambiguously refers to whoever is currently speaking.',
    diagramNote: '`this` pointer (0x1000) resolves shadowed parameter & chains calls fluently.',
    algorithmSteps: ['Disambiguate `this->x = x`.', 'Return `*this` reference.', 'Chain `.add(5).add(10)`.'],
    cppCode: `#include <iostream>
using namespace std;

class Calc {
    int total;
public:
    Calc(int total = 0) { this->total = total; }
    Calc& add(int n) { total += n; return *this; }
    int result() const { return total; }
};

int main() {
    Calc c(10);
    cout << "Chained total = " << c.add(5).add(20).result() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'start=10, .add(5).add(20)', output: 'Chained total = 35' },
    codeExplanations: [
      { statement: 'this->total = total;', detail: 'Resolves shadowed parameter name cleanly.' },
      { statement: 'return *this;', detail: 'Returns reference to invoking object for method chaining.' },
    ],
    dryRun: {
      sampleInput: 'Calc(10).add(5).add(20)',
      steps: [
        { step: '1', variables: 'total=10', state: 'Constructed', note: 'this->total initialized to 10' },
        { step: '2', variables: 'total=15', state: 'Chained #1', note: 'add(5) updates & returns c&' },
        { step: '3', variables: 'total=35', state: 'Chained #2', note: 'add(20) returns 35' },
      ],
      finalOutput: 'Chained total = 35',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Passed via CPU register at zero extra cost.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Stored in existing call register/frame.' },
    commonMistakes: ['Returning `Calc` by value instead of `Calc&` during chaining—mutating temporary copies!'],
    interviewQuestions: [{ question: 'What is the type of `this` inside a `const` member function of class `Foo`?', answer: '`const Foo* const` (pointer and pointee both const).' }],
    mcq: [{ id: 'mcq-th-1', question: 'What happens if a method returns `Builder` (by value) instead of `Builder&` when chaining `.setA().setB()`?', options: ['Works identically', 'Modifies temporary copies instead of original object', 'Compile error', 'Causes stack overflow'], correctIndex: 1, explanation: 'Returning by value clones the object so `.setB()` modifies an unreferenced temporary.' }],
    practicePrompts: [{ id: 'pp-th-1', question: 'Guard copy assignment with `if (this == &other) return *this;`. Why?', hint: 'What if `obj = obj` runs on a class deleting internal pointers?', solution: 'Prevents freeing your own memory before copying from yourself.' }],
    revisionNotes: ['`this` points to current invoking object; non-existent in static methods; return `*this` (`T&`) to chain.'],
  }),

  makeOopTopic({
    id: 'oop-array-of-objects',
    moduleNumber: 3,
    title: 'Array of Objects',
    shortTitle: 'Array of Objects',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['Contiguous Object Array', 'Default Constructor Rule', 'Loop Traversal'],
    learningObjectives: [
      'Declare and process fixed and vector-backed arrays of class objects.',
      'Understand why uninitialized C-style object arrays require a default constructor.',
    ],
    whatIsIt:
      'An array of objects stores multiple instances of the same class sequentially in contiguous memory under a single indexed array identifier.',
    definition:
      '`Student cls[3];` creates 3 adjacent `Student` instances, invoking the default constructor 3 times in index order `0 -> 1 -> 2`.',
    whyNeedIt:
      'Managing collections like 60 students, 10 inventory items, or 100 graph nodes requires indexed batches rather than naming `s1, s2, ..., s60`.',
    detailedExplanation: [
      'If a class defines ONLY a parameterized constructor without defaults, `Student arr[3];` fails to compile unless initialized explicitly: `Student arr[2] = {Student(1), Student(2)};`.',
      'Prefer `std::vector<Student>` in modern C++ so you can grow dynamically and pass constructor args with `emplace_back()`.',
    ],
    syntax: `Student batch[3];
for (int i = 0; i < 3; i++) batch[i].print();`,
    workingPrinciple: ['Allocates `N * sizeof(Obj)` bytes contiguously; destructors fire in reverse `N-1 -> 0`.'],
    realWorldAnalogy: 'Rows of identical locker cubbies along a school hallway—cubby[0], cubby[1], cubby[2] each store one student’s belongings.',
    diagramNote: 'Contiguous array objects team[0], team[1], team[2] indexed cleanly.',
    algorithmSteps: ['Create vector/array of Item objects.', 'Loop index i to compute total score.'],
    cppCode: `#include <iostream>
using namespace std;

class Item {
public:
    int price = 0;
    void set(int p) { price = p; }
};

int main() {
    Item cart[3];
    cart[0].set(120); cart[1].set(80); cart[2].set(50);
    int sum = 0;
    for (int i = 0; i < 3; i++) sum += cart[i].price;
    cout << "Cart Total = " << sum << endl;
    return 0;
}`,
    cppInputOutput: { input: '120, 80, 50', output: 'Cart Total = 250' },
    codeExplanations: [{ statement: 'Item cart[3];', detail: 'Allocates 3 adjacent Item objects initialized to price=0.' }],
    dryRun: {
      sampleInput: '120, 80, 50',
      steps: [
        { step: '1', variables: 'i=0, sum=120', state: 'Element 0', note: 'Added cart[0].price' },
        { step: '2', variables: 'i=2, sum=250', state: 'Total Done', note: 'Sum across all 3 objects = 250' },
      ],
      finalOutput: 'Cart Total = 250',
    },
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)', explanation: 'Iterates once across n objects.' },
    spaceComplexity: { auxiliary: 'O(n * sizeof(Item))', explanation: 'Contiguous storage for n instances.' },
    commonMistakes: ['Declaring `MyClass arr[5];` when `MyClass` lacks a default constructor.'],
    interviewQuestions: [{ question: 'In what order are constructors and destructors called for `Obj arr[3]`?', answer: 'Constructors: arr[0], arr[1], arr[2]; Destructors: arr[2], arr[1], arr[0].' }],
    mcq: [{ id: 'mcq-ao-1', question: 'What is required when declaring `Box arr[5];` without brace arguments?', options: ['A friend function', 'A default constructor', 'A virtual function', 'Static counter'], correctIndex: 1, explanation: 'Each uninitialized array element must be constructible with 0 arguments.' }],
    practicePrompts: [{ id: 'pp-ao-1', question: 'Find the highest-priced Item inside `cart[3]`.', hint: 'Track `maxP` in loop.', solution: 'Compare each `cart[i].price > maxP`.' }],
    revisionNotes: ['Default constructor needed for bare `Obj arr[N]`; destructors run in reverse index order.'],
  }),

  makeOopTopic({
    id: 'oop-string-class-basics',
    moduleNumber: 3,
    title: 'Standard C++ String Class – Defining and Assigning String Objects',
    shortTitle: 'std::string Basics',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    visualizerKind: 'array',
    subtopics: ['<string> Header', 'Initialization Forms', 'Assignment =', 'Concatenation +'],
    learningObjectives: [
      'Construct and assign `std::string` objects safely without fixed C-array overflow bugs.',
      'Compare `std::string` vs null-terminated `char[]` C-strings.',
    ],
    whatIsIt:
      '`std::string` is the standard C++ class in `<string>` encapsulating dynamically sized character sequences with automatic memory management.',
    definition:
      'An STL object managing heap/SSO character storage cleanly, supporting natural assignment (`=`), comparison (`==`, `<`), and concatenation (`+`).',
    whyNeedIt:
      'Eliminates manual `strcpy`, `strlen`, and fixed-buffer overflow hazards common in raw C `char[]` arrays.',
    detailedExplanation: [
      'Constructors include default (`""`), literal (`string s = "DSAverse"`), repeat (`string stars(5, \'*\')`), and copy (`string t = s`).',
      'Unlike `char[]`, you can assign one `std::string` to another with `b = a;` directly.',
    ],
    syntax: `#include <string>
string s1 = "OOP";
string s2(4, '!');
string s3 = s1 + " " + "C++";`,
    workingPrinciple: ['Small String Optimization (SSO) keeps short strings directly on stack; longer ones allocate heap buffer automatically.'],
    realWorldAnalogy: 'An expandable elastic folder for letters vs a rigid shoebox (`char[20]`) that spills if you add 21 letters.',
    diagramNote: 'Contiguous char sequence blocks managed safely by std::string.',
    algorithmSteps: ['Initialize string s1.', 'Assign/concatenate s2.', 'Output length and joined text.'],
    cppCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string first = "Hello";
    string second = "C++";
    string combined = first + " " + second;
    cout << combined << " (len=" << combined.length() << ")" << endl;
    return 0;
}`,
    cppInputOutput: { input: '"Hello" + " " + "C++"', output: 'Hello C++ (len=9)' },
    codeExplanations: [{ statement: 'first + " " + second', detail: 'Concatenates strings dynamically without buffer sizing.' }],
    dryRun: {
      sampleInput: 'Hello, C++',
      steps: [{ step: '1', variables: 'combined="Hello C++", len=9', state: 'Concatenated', note: 'Auto-sized to 9 chars' }],
      finalOutput: 'Hello C++ (len=9)',
    },
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)', explanation: 'Linear in string character length n.' },
    spaceComplexity: { auxiliary: 'O(n)', explanation: 'Dynamic capacity fits characters cleanly.' },
    commonMistakes: ['Attempting `string s = "A" + "B";` — both literals are `const char*`; make at least one side `string("A") + "B"`.'],
    interviewQuestions: [{ question: 'What is Small String Optimization (SSO)?', answer: 'Storing short strings (~15 chars) inline inside the `std::string` object instead of doing a heap allocation.' }],
    mcq: [{ id: 'mcq-str-1', question: 'Why does `"Hi " + "World"` fail in C++ unless wrapped in `string(...)`?', options: ['Too short', 'Two `const char*` pointers cannot be added with `+`', 'Missing `<cmath>`', 'Strings are immutable'], correctIndex: 1, explanation: 'At least one operand must be a `std::string` to invoke overloaded `operator+`.' }],
    practicePrompts: [{ id: 'pp-str-1', question: 'Create a banner string of 10 `-` characters cleanly.', hint: 'Use constructor `(count, char)`.', solution: 'string line(10, \'-\');' }],
    revisionNotes: ['Always prefer `std::string` over raw `char[]` in C++ OOP; `+`, `==`, `=` work natively.'],
  }),

  makeOopTopic({
    id: 'oop-string-member-functions',
    moduleNumber: 3,
    title: 'Member Functions of String Class',
    shortTitle: 'std::string Member Functions',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    visualizerKind: 'array',
    subtopics: ['length() / size()', 'at() Bounds Check', 'substr()', 'find() & npos'],
    learningObjectives: [
      'Inspect length, extract substrings (`substr`), and search substrings (`find`) safely.',
      'Check `pos != string::npos` before using search indices.',
    ],
    whatIsIt:
      '`std::string` exposes built-in inspection and query methods including `length()`, `empty()`, `at()`, `substr()`, `find()`, and `compare()`.',
    definition:
      'Query member functions read, slice, or locate patterns within a string in `O(1)` (length/at) or `O(n*m)` (`find`) without manual null-terminator loops.',
    whyNeedIt:
      'Parsing tokens, checking file extensions, and validating inputs become safe 1-line operations instead of fragile pointer loops.',
    detailedExplanation: [
      '`s.at(i)` performs bounds checking and throws `out_of_range` on bad index; `s[i]` skips bounds checks for raw speed.',
      '`s.substr(pos, len)` copies `len` characters starting at `pos`.',
      '`s.find(sub)` returns the first index, or `string::npos` if absent.',
    ],
    syntax: `string s = "DSAverse";
size_t idx = s.find("verse"); // 3
string sub = s.substr(0, 3);  // "DSA"`,
    workingPrinciple: ['O(1) size stored as member field; `find` scans character window until match or `npos`.'],
    realWorldAnalogy: 'Built-in magnifying glass and highlighter tools attached directly to your text document.',
    diagramNote: 'Character slots inspected by substr(0,3) & find().',
    algorithmSteps: ['Call `s.length()`.', 'Slice `substr(0, 3)`.', 'Locate `"C++"` via `find()`.'],
    cppCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string title = "DSAverse_CPP";
    cout << "Len=" << title.length()
         << " | Sub=" << title.substr(0, 8) << endl;
    return 0;
}`,
    cppInputOutput: { input: '"DSAverse_CPP"', output: 'Len=12 | Sub=DSAverse' },
    codeExplanations: [{ statement: 'title.substr(0, 8)', detail: 'Extracts 8 characters starting from index 0.' }],
    dryRun: {
      sampleInput: '"DSAverse_CPP"',
      steps: [{ step: '1', variables: 'len=12, sub="DSAverse"', state: 'Queried', note: 'Extracted prefix cleanly' }],
      finalOutput: 'Len=12 | Sub=DSAverse',
    },
    timeComplexity: { best: 'O(1)', average: 'O(k)', worst: 'O(n*m)', explanation: 'length/at are O(1); substr is O(k); find is O(n*m).' },
    spaceComplexity: { auxiliary: 'O(k)', explanation: 'substr allocates a new string of length k.' },
    commonMistakes: ['Writing `if (s.find("x") >= 0)` when `find` returns unsigned `size_t` (`string::npos` is max `size_t`, always >= 0!).'],
    interviewQuestions: [{ question: 'Why compare `s.find(p) == string::npos` instead of `< 0`?', answer: '`size_t` is unsigned, so checking `< 0` is always false!' }],
    mcq: [{ id: 'mcq-smf-1', question: 'Which method performs bounds-checked character access on `std::string`?', options: ['operator[]', 'at()', 'front()', 'c_str()'], correctIndex: 1, explanation: '`s.at(i)` throws `std::out_of_range` on invalid indices.' }],
    practicePrompts: [{ id: 'pp-smf-1', question: 'Extract file extension `.cpp` from `"main.cpp"` dynamically.', hint: 'Find `\'.\'` first, then `substr(dotPos)`.', solution: 'auto p = f.find(\'.\'); if (p != string::npos) ext = f.substr(p);' }],
    revisionNotes: ['Always check `idx != string::npos` for `find()`; use `.at()` when bounds safety matters.'],
  }),

  makeOopTopic({
    id: 'oop-string-modifiers',
    moduleNumber: 3,
    title: 'Modifiers of String Class',
    shortTitle: 'std::string Modifiers',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    visualizerKind: 'array',
    subtopics: ['append / +=', 'push_back / pop_back', 'insert / erase / replace', 'clear'],
    learningObjectives: [
      'Modify `std::string` instances in place using `append`, `push_back`, `insert`, `erase`, `replace`, and `clear`.',
    ],
    whatIsIt:
      'String modifiers mutate the contents of an existing `std::string` object in place without manually reallocating or copying raw buffers.',
    definition:
      'Mutating member functions (`+=`, `append()`, `push_back()`, `pop_back()`, `insert()`, `erase()`, `replace()`, `clear()`) resize and update character storage safely.',
    whyNeedIt:
      'In-place character appending (`s += ch` or `s.push_back(ch)`) is amortized `O(1)`, avoiding the `O(n²)` trap of `s = s + ch` inside loops!',
    detailedExplanation: [
      '`s.push_back(ch)` adds one char in amortized `O(1)`; `s.pop_back()` removes the last char in `O(1)`.',
      '`s.insert(pos, str)`, `s.erase(pos, len)`, and `s.replace(pos, len, newStr)` edit middle segments cleanly.',
    ],
    syntax: `string s = "Code";
s.push_back('!');
s.insert(4, " C++"); // "Code C++!"
s.erase(4, 4);      // "Code!"`,
    workingPrinciple: ['Shifts trailing suffix bytes automatically when inserting or erasing in the middle; doubles capacity on append overflow.'],
    realWorldAnalogy: 'Editing a live word processor document: backspace pops the end, insert opens space mid-word cleanly.',
    diagramNote: 'In-place buffer grows/shifts cleanly under push_back, insert, and erase.',
    algorithmSteps: ['Start with "Hello".', 'Append " OOP".', 'Insert "C++ " before "OOP".'],
    cppCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "Hello";
    s.append(" OOP");
    s.push_back('!');
    cout << "Modified string: " << s << endl;
    return 0;
}`,
    cppInputOutput: { input: '"Hello" -> append " OOP" -> push_back \'!\'', output: 'Modified string: Hello OOP!' },
    codeExplanations: [{ statement: 's.append(" OOP"); s.push_back(\'!\');', detail: 'Mutates s in-place safely with amortized O(1) capacity growth.' }],
    dryRun: {
      sampleInput: '"Hello"',
      steps: [
        { step: '1', variables: 's="Hello"', state: 'Initial', note: '5 characters' },
        { step: '2', variables: 's="Hello OOP!"', state: 'Appended', note: 'Modified in place -> Hello OOP!' },
      ],
      finalOutput: 'Modified string: Hello OOP!',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(n)', explanation: 'push_back/pop_back are amortized O(1); middle insert/erase shift O(n).' },
    spaceComplexity: { auxiliary: 'O(1) amortized', explanation: 'Reuses spare capacity until growth.' },
    commonMistakes: ['Writing `s = s + c` inside a loop instead of `s += c` (`O(n²)` vs `O(n)` total!).'],
    interviewQuestions: [{ question: 'Why is `s += ch` asymptotically faster than `s = s + ch` in a loop?', answer: '`+=` mutates `s` in place in amortized O(1); `s + ch` allocates a full brand-new copy O(n) every iteration!' }],
    mcq: [{ id: 'mcq-sm-1', question: 'Which loop build of a 100,000-char string runs in O(n) rather than O(n²)?', options: ['s = s + ch', 's.push_back(ch)', 's = ch + s', 's.insert(0, 1, ch)'], correctIndex: 1, explanation: '`push_back` (or `+=`) appends at the end in amortized O(1).' }],
    practicePrompts: [{ id: 'pp-sm-1', question: 'Given `s = "abcdef"`, erase `"cd"` using a single `erase()` call.', hint: 'Index 2, length 2.', solution: 's.erase(2, 2); // "abef"' }],
    revisionNotes: ['Prefer `+=` / `push_back()` in loops (`O(n)` total); middle `insert`/`erase` take `O(n)`.'],
  }),

  makeOopTopic({
    id: 'oop-pointer-vs-reference',
    moduleNumber: 3,
    title: 'Differences between Pointer and Reference Variables',
    shortTitle: 'Pointer vs Reference',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['Nullability', 'Reassignment', 'Syntax & Indirection', 'Arithmetic'],
    learningObjectives: [
      'Compare pointers (`T*`) and references (`T&`) across 6 dimensions accurately.',
      'Select the right tool in C++ function signatures and data structures.',
    ],
    whatIsIt:
      'Both pointers and references refer indirectly to objects in memory, but pointers are first-class variables holding mutable addresses whereas references are immutable aliases.',
    definition:
      'A pointer (`T* p`) can be null, uninitialized, reassigned, or stepped via arithmetic; a reference (`T& r`) must initialize to a valid object once, cannot be null, and cannot rebind.',
    whyNeedIt:
      'Prevents null bugs by choosing references for mandatory parameters and pointers when null/optional/rebinding semantics are genuinely required (like Linked List `next` links).',
    detailedExplanation: [
      'Nullability: `int* p = nullptr` is valid; `int& r = nullptr` is illegal.',
      'Rebinding: `p = &y` points `p` elsewhere; `r = y` copies `y`’s value into `x`.',
      'Memory: `sizeof(p)` is always pointer size (4/8B); `sizeof(r)` equals `sizeof(referenced type)`.',
      'Arithmetic & Arrays: `p++` and arrays of pointers (`int* a[5]`) work; arrays of references (`int& a[5]`) are illegal.',
    ],
    syntax: `int x = 10, y = 20;
int* p = &x; p = &y; // rebinds to y
int& r = x;  r = y;  // overwrites x = 20!`,
    workingPrinciple: ['Pointers are independent address holders; references are compile-time alias names for existing objects.'],
    realWorldAnalogy: 'A pointer is a sticky note with a locker address you can erase and rewrite; a reference is a legal alias permanently welded to one person.',
    diagramNote: 'Pointer swaps target cleanly while Reference stays permanently bound to original variable.',
    algorithmSteps: ['Initialize pointer p=&x and reference r=x.', 'Compare effect of `r = y` vs `p = &y`.'],
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 20;
    int& r = x;
    int* p = &x;
    p = &y; // Rebinds pointer p to y
    r = 99; // Modifies x cleanly
    cout << "x=" << x << ", *p=" << *p << endl;
    return 0;
}`,
    cppInputOutput: { input: 'x=10, y=20', output: 'x=99, *p=20' },
    codeExplanations: [{ statement: 'p = &y;', detail: 'Moves pointer p to inspect y without touching x.' }, { statement: 'r = 99;', detail: 'Mutates x directly via its alias r.' }],
    dryRun: {
      sampleInput: 'x=10, y=20',
      steps: [{ step: '1', variables: 'x=99, *p=20', state: 'Rebound vs Alias', note: 'p moved to y; r stayed on x' }],
      finalOutput: 'x=99, *p=20',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Identical indirect machine instructions.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'No extra runtime overhead for references.' },
    commonMistakes: ['Writing `int& arr[5]` (invalid C++ — use `std::reference_wrapper` or pointers).'],
    interviewQuestions: [{ question: 'Why must Linked List `next` links use `Node*` instead of `Node&`?', answer: 'Because `next` must support `nullptr` at the tail and be reassigned during insertions/deletions!' }],
    mcq: [{ id: 'mcq-pvr-1', question: 'Which feature is supported by Pointers but NOT by References in C++?', options: ['Modifying caller variables', 'Avoiding big object copies', 'Being NULL and reassigned', 'Function parameters'], correctIndex: 2, explanation: 'References cannot be null or rebound to a different object.' }],
    practicePrompts: [{ id: 'pp-pvr-1', question: 'List 3 key differences between `int*` and `int&`.', hint: 'Nullability, rebinding, arithmetic.', solution: 'Pointers can be nullptr, reassigned, and incremented; references cannot.' }],
    revisionNotes: ['Use references where possible; use pointers where nullable/rebinding/linked semantics are needed.'],
  }),

  makeOopTopic({
    id: 'oop-multidimensional-arrays',
    moduleNumber: 3,
    title: 'Multidimensional Arrays – Inside main and Inside Class',
    shortTitle: 'Multidimensional Arrays',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    visualizerKind: 'dp',
    subtopics: ['2D Row-Major Storage', 'Passing Column Size', 'Matrix Inside Class'],
    learningObjectives: [
      'Compute physical row-major memory offsets for `mat[R][C]`.',
      'Encapsulate a 2D array safely inside a C++ class with row/column operations.',
    ],
    whatIsIt:
      'A multidimensional array (commonly 2D matrix `T a[R][C]`) stores grids sequentially in row-major order, either directly inside `main()` or encapsulated cleanly inside a class.',
    definition:
      'In C++, 2D array elements lie contiguously row after row: address of `a[i][j]` equals `Base + (i * COLS + j) * sizeof(T)`.',
    whyNeedIt:
      'Encapsulating matrices inside a class protects dimensions (`rows`, `cols`), validates bounds, and supports domain operations like transpose or matrix addition.',
    detailedExplanation: [
      'When passing a C-style 2D array to a standalone function (`void f(int m[][3], int r)`), you MUST supply all column dimensions except the first so the compiler knows row stride!',
      'Inside a class (`class Matrix`), storing the grid as a private member eliminates awkward function array signatures completely.',
    ],
    syntax: `class Matrix {
    int m[2][3];
public:
    void set(int r, int c, int v) { m[r][c] = v; }
};`,
    workingPrinciple: ['Row 0 occupies contiguous slots first, followed immediately by Row 1.'],
    realWorldAnalogy: 'Reading a printed spreadsheet one full horizontal row at a time from left to right before jumping to row 2.',
    diagramNote: '2x3 Row-Major grid highlighting address stride across rows and columns.',
    algorithmSteps: ['Initialize 2x3 array.', 'Encapsulate inside Matrix class.', 'Sum elements across nested loops.'],
    cppCode: `#include <iostream>
using namespace std;

class Matrix {
    int grid[2][3] = {{10, 20, 30}, {40, 50, 60}};
public:
    int get(int r, int c) const { return grid[r][c]; }
    int total() const {
        int s = 0;
        for (int i = 0; i < 2; i++)
            for (int j = 0; j < 3; j++) s += grid[i][j];
        return s;
    }
};

int main() {
    Matrix m;
    cout << "m[1][2]=" << m.get(1, 2) << " | Sum=" << m.total() << endl;
    return 0;
}`,
    cppInputOutput: { input: '2x3 matrix {{10..30},{40..60}}', output: 'm[1][2]=60 | Sum=210' },
    codeExplanations: [{ statement: 'grid[2][3]', detail: 'Private 2D array laid out contiguously row-by-row.' }],
    dryRun: {
      sampleInput: '{{10,20,30},{40,50,60}}',
      steps: [{ step: '1', variables: 'm[1][2]=60, Sum=210', state: 'Traversed', note: 'Row 0 + Row 1 = 210' }],
      finalOutput: 'm[1][2]=60 | Sum=210',
    },
    timeComplexity: { best: 'O(R*C)', average: 'O(R*C)', worst: 'O(R*C)', explanation: 'Visits all R*C cells.' },
    spaceComplexity: { auxiliary: 'O(R*C)', explanation: 'Contiguous row-major grid.' },
    commonMistakes: ['Omitting column width when passing raw 2D arrays to functions (`void fn(int a[][])` fails to compile).'],
    interviewQuestions: [{ question: 'Why is iterating row-by-row faster than column-by-column in C++?', answer: 'Row-major layout ensures sequential row accesses hit CPU L1 cache lines.' }],
    mcq: [{ id: 'mcq-2d-1', question: 'In C++ row-major order for `int A[3][4]`, which element follows `A[0][3]` directly in memory?', options: ['A[1][3]', 'A[1][0]', 'A[0][4]', 'A[2][0]'], correctIndex: 1, explanation: 'After finishing row 0 (`A[0][3]`), row 1 starts immediately at `A[1][0]`.' }],
    practicePrompts: [{ id: 'pp-2d-1', question: 'Compute physical byte offset of `A[2][3]` in `int A[4][5]` starting at 1000.', hint: '`(2*5 + 3) * 4`.', solution: '1000 + 13 * 4 = 1052.' }],
    revisionNotes: ['C++ stores 2D arrays Row-Major; inside a class, dimensions stay encapsulated cleanly.'],
  }),

  makeOopTopic({
    id: 'oop-pointer-to-data-member',
    moduleNumber: 3,
    title: 'Pointer to Data Member',
    shortTitle: 'Pointer to Member (::*)',
    difficulty: 'Advanced',
    estimatedMinutes: 22,
    subtopics: ['Class::* Syntax', '.* and ->* Operators', 'Relative Member Offset'],
    learningObjectives: [
      'Declare a pointer to a public class data member (`int Box::*ptr = &Box::width;`).',
      'Access that field dynamically across different objects using `obj.*ptr` and `objPtr->*ptr`.',
    ],
    whatIsIt:
      'A pointer to a data member stores the relative byte offset of a field inside a class blueprint rather than an absolute RAM address of one specific object.',
    definition:
      'Declared as `MemberType ClassName::*ptr = &ClassName::member;`, it pairs with an object via `.*` or object pointer via `->*`.',
    whyNeedIt:
      'Lets generic sorting/filtering routines select WHICH field of an object (`&Student::age` vs `&Student::gpa`) to inspect dynamically at runtime.',
    detailedExplanation: [
      'Notice a normal `int*` points to an absolute memory address of one instance variable, whereas `int Box::*p` acts like a reusable field selector usable on ANY `Box` instance!',
      'Using `obj.*p` resolves `address(obj) + offset(p)`.',
    ],
    syntax: `struct Box { int w, h; };
int Box::*dim = &Box::w;
Box b{10, 20};
cout << b.*dim; // 10`,
    workingPrinciple: ['Stores relative offset from object start; combined with object address via `.*` or `->*`.'],
    realWorldAnalogy: 'A selector dial saying "read the 2nd drawer" regardless of which filing cabinet (`obj1` or `obj2`) you apply it to.',
    diagramNote: 'Relative member offset applied via .* to any Box instance.',
    algorithmSteps: ['Bind `int Box::*pm = &Box::w`.', 'Read `b1.*pm`.', 'Rebind `pm = &Box::h` and read `b1.*pm`.'],
    cppCode: `#include <iostream>
using namespace std;

class Box {
public:
    int w = 10, h = 25;
};

int main() {
    Box b;
    int Box::*pm = &Box::w;
    cout << "Width=" << b.*pm;
    pm = &Box::h;
    cout << ", Height=" << b.*pm << endl;
    return 0;
}`,
    cppInputOutput: { input: 'w=10, h=25', output: 'Width=10, Height=25' },
    codeExplanations: [
      { statement: 'int Box::*pm = &Box::w;', detail: 'Declares offset selector pointing to Box::w.' },
      { statement: 'b.*pm', detail: 'Combines instance `b` with member selector `pm`.' },
    ],
    dryRun: {
      sampleInput: 'Box b(10, 25)',
      steps: [
        { step: '1', variables: 'pm=&Box::w, b.*pm=10', state: 'Selected w', note: 'Reads 10' },
        { step: '2', variables: 'pm=&Box::h, b.*pm=25', state: 'Selected h', note: 'Reads 25 using same pointer!' },
      ],
      finalOutput: 'Width=10, Height=25',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Single base + offset add instruction.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Stores offset word cleanly.' },
    commonMistakes: ['Writing `obj.*pm()` or omitting `&Box::` before member name.'],
    interviewQuestions: [{ question: 'Why cannot you store `&Box::staticVar` inside `int Box::*pm`?', answer: 'Static members have global addresses (`int*`), not per-object relative offsets!' }],
    mcq: [{ id: 'mcq-pdm-1', question: 'Which operator applies a pointer-to-member `pm` to an object pointer `Box* bp`?', options: ['bp.*pm', 'bp->pm', 'bp->*pm', '*bp.pm'], correctIndex: 2, explanation: 'Use `->*` with object pointers and `.*` with object values/references.' }],
    practicePrompts: [{ id: 'pp-pdm-1', question: 'Try accessing `b1.*pm` and `b2.*pm` using the same `pm` selector.', hint: 'Instantiate two Box objects with different values.', solution: 'Both resolve to their respective `w` fields dynamically.' }],
    revisionNotes: ['`Class::*` selects a field across ANY instance via `.*` (object) or `->*` (pointer).'],
  }),
];
