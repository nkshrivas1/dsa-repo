import { TopicDefinition } from '../../../types/syllabus';
import { makeOopTopic } from './factory';

export const OOPS_MODULE5_TOPICS: TopicDefinition[] = [
  makeOopTopic({
    id: 'oop-manager-functions',
    moduleNumber: 5,
    title: 'Manager Functions (Constructors and Destructor)',
    shortTitle: 'Manager Functions Overview',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['Automatic Lifecycle', 'Same Name Rule', 'No Return Type', 'RAII'],
    learningObjectives: [
      'Understand why constructors and destructors are called "manager functions".',
      'Recall naming, return-type, and automatic invocation rules.',
    ],
    whatIsIt:
      'Manager functions—Constructors (`ClassName(...)`) and Destructors (`~ClassName()`)—automatically manage object initialization on creation and cleanup on destruction.',
    definition:
      'Constructors share the exact class name (with no return type, not even `void`) and run on creation; the destructor (`~ClassName()`) takes no parameters and runs deterministically when the object leaves scope.',
    whyNeedIt:
      'Manually calling `.init()` and `.cleanup()` is easy to forget; manager functions guarantee valid initialization and leak-free teardown automatically (RAII).',
    detailedExplanation: [
      'Constructors can be overloaded (Default, Parameterized, Copy); there is only ONE destructor per class (no overloading, no parameters).',
      'Destructors execute automatically in reverse LIFO order when stack objects go out of scope.',
    ],
    syntax: `class Resource {
public:
    Resource()  { /* acquire */ }
    ~Resource() { /* release */ }
};`,
    workingPrinciple: ['Compiler injects constructor call at declaration and destructor call at every scope exit (`}` or `return` or `throw`).'],
    realWorldAnalogy: 'Automatic hotel room check-in preparation before you step in and automatic checkout housekeeping when you exit.',
    diagramNote: 'Object Lifecycle: Construct -> Active Use -> LIFO Destructor Cleanup.',
    algorithmSteps: ['Construct Manager object inside nested block.', 'Exit block.', 'Observe automatic ~Resource log.'],
    cppCode: `#include <iostream>
using namespace std;

class ScopeGuard {
    int id;
public:
    ScopeGuard(int x) : id(x) { cout << "Init(" << id << ") "; }
    ~ScopeGuard() { cout << "Clean(" << id << ") "; }
};

int main() {
    {
        ScopeGuard g1(1), g2(2);
    }
    cout << "Done" << endl;
    return 0;
}`,
    cppInputOutput: { input: 'g1(1), g2(2) nested block', output: 'Init(1) Init(2) Clean(2) Clean(1) Done' },
    codeExplanations: [{ statement: 'ScopeGuard g1(1), g2(2);', detail: 'Created 1 -> 2, destroyed LIFO 2 -> 1 upon exiting `}`.' }],
    dryRun: {
      sampleInput: 'ScopeGuard g1, g2',
      steps: [
        { step: '1', variables: 'Init(1), Init(2)', state: 'Constructed', note: 'Constructors execute in declaration order' },
        { step: '2', variables: 'Clean(2), Clean(1)', state: 'Destroyed LIFO', note: 'Destructors unwind in reverse order' },
      ],
      finalOutput: 'Init(1) Init(2) Clean(2) Clean(1) Done',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Deterministic direct function invocations.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Zero runtime garbage-collector overhead.' },
    commonMistakes: ['Writing `void ClassName()`—adding `void` turns a constructor into a normal method that never auto-runs!'],
    interviewQuestions: [{ question: 'Can a destructor be overloaded in C++?', answer: 'No! A class has exactly one destructor taking zero parameters.' }],
    mcq: [{ id: 'mcq-mgr-1', question: 'What is the return type of a C++ constructor?', options: ['void', 'int', 'Same class type', 'No return type at all'], correctIndex: 3, explanation: 'Constructors and destructors never specify any return type, not even `void`.' }],
    practicePrompts: [{ id: 'pp-mgr-1', question: 'What happens if you declare a class constructor under `private:`?', hint: 'Singleton pattern!', solution: 'External code cannot directly construct instances unless using a static factory method or friend.' }],
    revisionNotes: ['No return type on ctor/dtor; dtors run in reverse LIFO creation order automatically.'],
  }),

  makeOopTopic({
    id: 'oop-default-constructor',
    moduleNumber: 5,
    title: 'Default Constructor',
    shortTitle: 'Default Constructor',
    difficulty: 'Beginner',
    estimatedMinutes: 16,
    subtopics: ['Zero-Arg Constructor', 'Compiler-Synthesized Default', 'Suppression Rule'],
    learningObjectives: [
      'Write explicit default constructors and know when the compiler generates or suppresses its implicit default constructor.',
    ],
    whatIsIt:
      'A default constructor is a constructor callable with zero arguments (`ClassName()`), used when objects or arrays of objects are instantiated without initializer arguments.',
    definition:
      'Either a user-defined zero-argument constructor (`Foo() {}`) or a compiler-generated implicit constructor (provided ONLY when NO other constructors exist).',
    whyNeedIt:
      'Guarantees safe initial state (zeros/nullptr instead of uninitialized garbage) and enables creating `Foo arr[5]` or `vector<Foo>(5)`.',
    detailedExplanation: [
      'Crucial Rule: The instant you write ANY custom constructor (like `Foo(int x)`), the compiler STOPS generating an implicit `Foo()` unless you add `Foo() = default;` or define one!',
      'Using `Foo() = default;` in C++11+ cleanly asks the compiler to re-generate it.',
    ],
    syntax: `class Timer {
    int sec;
public:
    Timer() : sec(0) {} // Explicit default ctor
};`,
    workingPrinciple: ['Runs automatically on `Timer t;` or `new Timer`.'],
    realWorldAnalogy: 'Factory default settings loaded automatically when unboxing a brand-new phone.',
    diagramNote: 'Default Constructor initializes safe baseline fields (sec=0) on zero-arg instantiation.',
    algorithmSteps: ['Define `Timer()` setting `sec = 0`.', 'Instantiate `Timer t;`.', 'Inspect `t.getSec()`.'],
    cppCode: `#include <iostream>
using namespace std;

class Timer {
    int sec;
public:
    Timer() : sec(0) { cout << "Default ctor! "; }
    int get() const { return sec; }
};

int main() {
    Timer t;
    cout << "sec=" << t.get() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Timer t;', output: 'Default ctor! sec=0' },
    codeExplanations: [{ statement: 'Timer t;', detail: 'Calls zero-argument default constructor automatically.' }],
    dryRun: { sampleInput: 'Timer t;', steps: [{ step: '1', variables: 't.sec=0', state: 'Initialized', note: 'Safe zero state established' }], finalOutput: 'Default ctor! sec=0' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Constant-time initialization.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Object fields only.' },
    commonMistakes: ['Writing `Timer t();` which C++ parses as a FUNCTION returning `Timer`, NOT an object! Write `Timer t;` or `Timer t{};`.'],
    interviewQuestions: [{ question: 'When does C++ stop generating the implicit default constructor?', answer: 'As soon as you declare ANY user constructor (e.g., `Timer(int s)` or copy constructor).' }],
    mcq: [{ id: 'mcq-dc-1', question: 'If `class A { public: A(int x) {} };`, what happens on `A obj;`?', options: ['Zero-initializes members', 'Compile error: no matching default constructor', 'Calls A(0)', 'Undefined behavior'], correctIndex: 1, explanation: 'Declaring `A(int)` suppresses the implicit default constructor.' }],
    practicePrompts: [{ id: 'pp-dc-1', question: 'Fix `class A` above while still keeping `A(int x)` using modern C++.', hint: 'Add `A() = default;`.', solution: 'Add `A() = default;` inside public:.' }],
    revisionNotes: ['Write `Timer t;` (never `Timer t();`); defining a parameterized ctor suppresses implicit default ctor.'],
  }),

  makeOopTopic({
    id: 'oop-default-arg-constructor',
    moduleNumber: 5,
    title: 'Constructor with Default Arguments',
    shortTitle: 'Default-Arg Constructor',
    difficulty: 'Beginner',
    estimatedMinutes: 16,
    subtopics: ['Hybrid Constructor', 'Trailing Defaults', 'Ambiguity Prevention'],
    learningObjectives: [
      'Unify default and parameterized construction cleanly via `Box(int w = 1, int h = 1)`.',
    ],
    whatIsIt:
      'A constructor with default arguments provides fallback values for trailing parameters, enabling one constructor to behave as both a default and a parameterized constructor.',
    definition:
      '`Point(int x = 0, int y = 0)` handles `Point()`, `Point(5)`, and `Point(5, 9)` cleanly using a single definition.',
    whyNeedIt:
      'Reduces constructor boilerplate dramatically while preventing repetitive initialization code.',
    detailedExplanation: [
      'NEVER define a separate `Point()` alongside `Point(int x = 0, int y = 0)` — calling `Point p;` becomes ambiguous between the two constructors!',
    ],
    syntax: `class Point {
    int x, y;
public:
    Point(int a = 0, int b = 0) : x(a), y(b) {}
};`,
    workingPrinciple: ['Trailing defaults fill omitted constructor args at call site.'],
    realWorldAnalogy: 'A customizable ticket template defaulting to Economy / Window unless specified otherwise.',
    diagramNote: 'Single constructor handles 0, 1, or 2 args via trailing default substitution.',
    algorithmSteps: ['Define `Rect(int w = 10, int h = 5)`.', 'Construct `r1` (no args), `r2(4)` (1 arg), `r3(4, 8)` (2 args).'],
    cppCode: `#include <iostream>
using namespace std;

class Rect {
    int w, h;
public:
    Rect(int width = 10, int height = 5) : w(width), h(height) {}
    int area() const { return w * h; }
};

int main() {
    Rect r1, r2(4), r3(4, 8);
    cout << r1.area() << " " << r2.area() << " " << r3.area() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Rect(), Rect(4), Rect(4,8)', output: '50 20 32' },
    codeExplanations: [{ statement: 'Rect(int width = 10, int height = 5)', detail: 'Serves as 0-arg, 1-arg, and 2-arg constructor simultaneously.' }],
    dryRun: { sampleInput: 'r1, r2(4), r3(4,8)', steps: [{ step: '1', variables: '50, 20, 32', state: 'Constructed', note: 'Defaults filled left-to-right omissions' }], finalOutput: '50 20 32' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Resolved at compile time.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Fixed member storage.' },
    commonMistakes: ['Adding a separate `Rect() {}` alongside `Rect(int w = 10, int h = 5)`, causing ambiguous `Rect r;` error!'],
    interviewQuestions: [{ question: 'Why does `Box() {}` clash with `Box(int x = 1)`?', answer: 'When invoked with 0 arguments (`Box b;`), both constructors match equally well -> compile-time ambiguity.' }],
    mcq: [{ id: 'mcq-dac-1', question: 'What occurs if a class defines BOTH `A()` and `A(int x = 5)` and `main()` writes `A obj;`?', options: ['Calls `A()`', 'Calls `A(5)`', 'Compile error: ambiguous call', 'Runtime error'], correctIndex: 2, explanation: 'Both constructors are viable for 0 arguments.' }],
    practicePrompts: [{ id: 'pp-dac-1', question: 'Mark `explicit` on a 1-arg default-argument ctor — why is that useful?', hint: 'Prevents unwanted implicit `Rect r = 4;` conversions.', solution: '`explicit` enforces explicit construction `Rect r(4)`.' }],
    revisionNotes: ['Never define a separate 0-arg constructor alongside an all-defaults constructor.'],
  }),

  makeOopTopic({
    id: 'oop-destructor',
    moduleNumber: 5,
    title: 'Destructors',
    shortTitle: 'Destructors (~Class)',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['~ClassName()', 'Reverse LIFO Order', 'Heap Freeing', 'No Overloading'],
    learningObjectives: [
      'Write clean destructors to release heap arrays, files, and locks deterministically.',
      'Predict exact destruction order across local blocks and member objects.',
    ],
    whatIsIt:
      'A destructor (`~ClassName()`) is a special member function invoked automatically the instant an object goes out of scope or is destroyed via `delete`.',
    definition:
      'Prefixed with tilde `~`, taking zero parameters and no return type, a destructor performs deterministic resource cleanup before object memory is reclaimed.',
    whyNeedIt:
      'C++ has no background garbage collector—RAII destructors guarantee deterministic release of memory, file handles, and mutexes even during early returns or exceptions.',
    detailedExplanation: [
      'Destruction always mirrors construction in strict LIFO reverse order.',
      'For heap objects allocated via `new`, the destructor runs ONLY when `delete ptr;` is executed!',
    ],
    syntax: `class Packet {
    int* buf;
public:
    Packet()  { buf = new int[16]; }
    ~Packet() { delete[] buf; }
};`,
    workingPrinciple: ['Runs automatically at `}` scope exit or `delete`, unwinding local objects bottom-to-top.'],
    realWorldAnalogy: 'Automatically switching off lights and returning keys cleanly every time you walk out a room door.',
    diagramNote: 'Timeline showing Obj1 -> Obj2 create followed by ~Obj2 -> ~Obj1 destruction.',
    algorithmSteps: ['Create dynamic heap object via new.', 'Trigger delete and verify ~Session runs.'],
    cppCode: `#include <iostream>
using namespace std;

class Session {
    string tag;
public:
    Session(string t) : tag(t) { cout << "+Open:" << tag << " "; }
    ~Session() { cout << "-Close:" << tag << " "; }
};

int main() {
    Session s1("A");
    { Session s2("B"); }
    cout << "Mid ";
    return 0;
}`,
    cppInputOutput: { input: 's1("A") outer, s2("B") inner', output: '+Open:A +Open:B -Close:B Mid -Close:A' },
    codeExplanations: [{ statement: '{ Session s2("B"); }', detail: 'Closes B immediately at inner `}`, well before `Mid`!' }],
    dryRun: {
      sampleInput: 'Nested A & B',
      steps: [
        { step: '1', variables: 'open A, B', state: 'Nested Active', note: 'Both alive in inner scope' },
        { step: '2', variables: '-Close:B, Mid, -Close:A', state: 'LIFO Cleanup', note: 'B destroyed before Mid; A at main return' },
      ],
      finalOutput: '+Open:A +Open:B -Close:B Mid -Close:A',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(n)', explanation: 'Depends on cleanup loop or resource count.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Frees owned heap memory back to allocator.' },
    commonMistakes: ['Calling `obj.~ClassName()` manually on stack variables (causes double destruction when scope exits!).'],
    interviewQuestions: [{ question: 'Why should destructors NEVER throw uncaught exceptions?', answer: 'If a second exception leaves a destructor during stack unwinding for an active exception, `std::terminate()` crashes the program immediately.' }],
    mcq: [{ id: 'mcq-dt-1', question: 'When does the destructor run for `Box* p = new Box();`?', options: ['End of function block automatically', 'Only when `delete p;` is called', 'Never', 'Before constructor'], correctIndex: 1, explanation: 'Raw heap allocations live until explicitly `delete`d (use `unique_ptr` to automate it).' }],
    practicePrompts: [{ id: 'pp-dt-1', question: 'Observe destructor firing order when `return 0;` runs early inside an `if` block.', hint: 'RAII ensures cleanup on EVERY exit path.', solution: 'Local objects declared before `return` still have their destructors executed.' }],
    revisionNotes: ['Tilde `~ClassName()`, 0 params, 1 per class, LIFO scope-exit execution.'],
  }),

  makeOopTopic({
    id: 'oop-parameterized-constructor',
    moduleNumber: 5,
    title: 'Parameterized Constructor',
    shortTitle: 'Parameterized Constructor',
    difficulty: 'Beginner',
    estimatedMinutes: 16,
    subtopics: ['Arguments at Creation', 'Implicit vs explicit', 'Multiple Overloads'],
    learningObjectives: [
      'Initialize objects directly with distinct initial values at creation time.',
      'Understand why `explicit` guards single-argument constructors from unintended implicit conversions.',
    ],
    whatIsIt:
      'A parameterized constructor accepts arguments at object creation time so each object starts immediately in a customized, valid state.',
    definition:
      '`Account(string owner, double bal)` receives caller arguments directly upon declaration (`Account a("Neha", 500);`).',
    whyNeedIt:
      'Avoids awkward "half-baked" objects created empty and requiring mandatory `.init()` calls afterward.',
    detailedExplanation: [
      'Direct initialization `User u("A", 20);` or uniform brace initialization `User u{"A", 20};`.',
      'Single-argument constructors without `explicit` allow implicit conversion (`void f(Box b)` accepting `f(10)`); mark single-arg ctors `explicit` unless conversion is desired.',
    ],
    syntax: `class User {
    string name; int id;
public:
    User(string n, int i) : name(n), id(i) {}
};`,
    workingPrinciple: ['Binds arguments directly into constructor parameters on object creation.'],
    realWorldAnalogy: 'Custom-ordering a laptop with exact RAM and SSD installed at the factory rather than buying an empty chassis and installing parts later.',
    diagramNote: 'Parameterized arguments populate distinct objects right at construction.',
    algorithmSteps: ['Define parameterized Student(name, gpa).', 'Instantiate s1 & s2 with distinct arguments.'],
    cppCode: `#include <iostream>
#include <string>
using namespace std;

class Book {
    string title;
    int pages;
public:
    Book(string t, int p) : title(t), pages(p) {}
    void info() const { cout << title << " (" << pages << "p)" << endl; }
};

int main() {
    Book b1("C++ Primer", 970);
    b1.info();
    return 0;
}`,
    cppInputOutput: { input: '"C++ Primer", 970', output: 'C++ Primer (970p)' },
    codeExplanations: [{ statement: 'Book b1("C++ Primer", 970);', detail: 'Constructs fully valid Book object in one statement.' }],
    dryRun: { sampleInput: 'C++ Primer, 970', steps: [{ step: '1', variables: 'title="C++ Primer", pages=970', state: 'Constructed', note: 'Ready immediately' }], finalOutput: 'C++ Primer (970p)' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Single construction pass.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'No duplicate post-default assignment.' },
    commonMistakes: ['Forgetting that defining a parameterized constructor disables the compiler’s default constructor unless `= default` or default values are added.'],
    interviewQuestions: [{ question: 'What does the `explicit` keyword prevent on a single-argument constructor?', answer: 'Accidental silent implicit conversions like `Book b = 500;`.' }],
    mcq: [{ id: 'mcq-pc-1', question: 'Which keyword prevents `Distance d = 100;` implicit conversion for `Distance(int m)`?', options: ['const', 'explicit', 'static', 'virtual'], correctIndex: 1, explanation: '`explicit` allows `Distance d(100)` while forbidding silent `Distance d = 100`.' }],
    practicePrompts: [{ id: 'pp-pc-1', question: 'Overload `Book` with both `(title, pages)` and `(title)` defaulting pages to 100.', hint: 'Overload or use default parameter `int p = 100`.', solution: 'Book(string t, int p = 100) : title(t), pages(p) {}' }],
    revisionNotes: ['Parameterized ctors initialize valid state immediately; mark 1-arg ctors `explicit` by default.'],
  }),

  makeOopTopic({
    id: 'oop-copy-constructor',
    moduleNumber: 5,
    title: 'Copy Constructor',
    shortTitle: 'Copy Constructor (Shallow vs Deep)',
    difficulty: 'Intermediate',
    estimatedMinutes: 28,
    subtopics: ['Class(const Class&)', 'Shallow Copy Aliasing', 'Deep Copy Allocation', 'Double-Free Prevention'],
    learningObjectives: [
      'Write a proper `ClassName(const ClassName& other)` copy constructor.',
      'Contrast shallow pointer-copy bugs against safe deep copy allocation.',
    ],
    whatIsIt:
      'A copy constructor (`T(const T& other)`) creates a brand-new object as an independent clone of an existing object.',
    definition:
      'Invoked automatically on `T b = a;`, passing objects by value, or returning objects by value; deep copy clones heap resources rather than copying raw pointer addresses.',
    whyNeedIt:
      'The compiler’s default member-wise (shallow) copy copies raw pointers literally—meaning TWO objects point to the SAME heap buffer, causing double-free crashes when destructors run!',
    detailedExplanation: [
      'Why MUST the parameter be `const T&` (a reference)? Passing by value `T(T other)` would call the copy constructor recursively in an infinite loop!',
      'Deep copy allocates fresh heap memory (`data = new int(*other.data);`) so mutations or destruction on clone `b` leave `a` untouched.',
    ],
    syntax: `class Box {
    int* p;
public:
    Box(int v) : p(new int(v)) {}
    Box(const Box& o) : p(new int(*o.p)) {} // Deep copy!
    ~Box() { delete p; }
};`,
    workingPrinciple: ['Allocates separate heap target `*p = *other.p` so both objects remain independent.'],
    realWorldAnalogy: 'Shallow copy is handing someone a duplicate key to YOUR single house (when one sells the house, the other gets locked out); Deep copy builds an identical second house with fresh furnishings.',
    diagramNote: 'obj1 (Heap 0x4000) -> Deep Copy creates obj2 with separate Heap 0x5200!',
    algorithmSteps: ['Construct obj1 with heap value 10.', 'Copy construct obj2 = obj1.', 'Mutate obj2 to 99; verify obj1 remains 10.'],
    cppCode: `#include <iostream>
using namespace std;

class HeapInt {
public:
    int* ptr;
    HeapInt(int v) : ptr(new int(v)) {}
    HeapInt(const HeapInt& other) {
        ptr = new int(*other.ptr); // Deep copy!
    }
    ~HeapInt() { delete ptr; }
};

int main() {
    HeapInt a(10);
    HeapInt b = a;
    *b.ptr = 99;
    cout << "a=" << *a.ptr << ", b=" << *b.ptr << endl;
    return 0;
}`,
    cppInputOutput: { input: 'a(10), b=a, *b.ptr=99', output: 'a=10, b=99' },
    codeExplanations: [{ statement: 'ptr = new int(*other.ptr);', detail: 'Allocates independent heap slot instead of aliasing `other.ptr`.' }],
    dryRun: {
      sampleInput: 'a(10), b=a, *b=99',
      steps: [
        { step: '1', variables: 'a.ptr=0x4000(10)', state: 'Created a', note: 'Heap int 10' },
        { step: '2', variables: 'b.ptr=0x5200(10)', state: 'Deep Copied', note: 'Separate heap int allocated' },
        { step: '3', variables: '*a=10, *b=99', state: 'Independent', note: 'Mutating b left a untouched' },
      ],
      finalOutput: 'a=10, b=99',
    },
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)', explanation: 'Clones n owned heap elements.' },
    spaceComplexity: { auxiliary: 'O(n)', explanation: 'Allocates separate independent heap buffer.' },
    commonMistakes: ['Omitting `&` in `T(const T other)` -> illegal infinite recursion!'],
    interviewQuestions: [{ question: 'Why MUST a copy constructor take its parameter by reference (`const T&`)?', answer: 'Passing by value would invoke the copy constructor itself to copy the argument, causing infinite recursion!' }],
    mcq: [{ id: 'mcq-cc-1', question: 'What happens if a class with `int* data = new int(5);` relies on the compiler default copy constructor and creates `Obj b = a;`?', options: ['Deep copy happens automatically', 'Both `a.data` and `b.data` share the SAME address (double-free risk)', 'Syntax error', 'b.data becomes nullptr'], correctIndex: 1, explanation: 'Default copy performs shallow memberwise pointer copy.' }],
    practicePrompts: [{ id: 'pp-cc-1', question: 'Also write `HeapInt& operator=(const HeapInt& other)` safely handling `this == &other`.', hint: 'Check `if (this == &other) return *this;`.', solution: 'Guard self-assignment, allocate copy, free old `ptr`, return `*this`.' }],
    revisionNotes: ['Signature: `T(const T& other)`; deep copy is mandatory whenever a class owns raw dynamic memory.'],
  }),

  makeOopTopic({
    id: 'oop-initializer-lists',
    moduleNumber: 5,
    title: 'Initializer Lists',
    shortTitle: 'Member Initializer Lists',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['Colon : Syntax', 'const & Reference Fields', 'Declaration Order Trap'],
    learningObjectives: [
      'Initialize members directly before the constructor body executes using `: member(val)`.',
      'Identify the 3 cases where initializer lists are MANDATORY in C++ (`const`, reference `&`, base/member without default ctor).',
    ],
    whatIsIt:
      'A member initializer list (`Ctor(args) : field1(v1), field2(v2) {}`) initializes class members directly before entering the constructor body.',
    definition:
      'Comma-separated member initializers placed after `:` construct fields in one direct step rather than default-constructing then re-assigning inside `{ ... }`.',
    whyNeedIt:
      '`const` members, reference members (`int& r`), and member objects lacking a default constructor CANNOT be assigned inside `{ }`—they MUST be initialized in the initializer list!',
    detailedExplanation: [
      'Performance benefit: For `std::string` fields, writing `name = n;` inside `{}` runs TWO steps (default-construct empty string + assignment overwrite), whereas `: name(n)` initializes directly in ONE step!',
      'CRITICAL TRAP: Members are ALWAYS initialized in the order they are DECLARED inside the class, regardless of their order in the `: list`!',
    ],
    syntax: `class Config {
    const int id;
    int& counterRef;
    string label;
public:
    Config(int i, int& c, string l) : id(i), counterRef(c), label(l) {}
};`,
    workingPrinciple: ['Executes direct initialization before constructor braces run, strictly in class declaration order.'],
    realWorldAnalogy: 'Pouring colored concrete directly into a foundation mold (`: x(val)`) instead of pouring gray concrete first and painting over it afterward (`x = val;`).',
    diagramNote: 'Direct 1-step member initialization before constructor body runs.',
    algorithmSteps: ['Declare `const int id`.', 'Initialize `: id(val), name(n)` in initializer list.', 'Verify const field initializes legally.'],
    cppCode: `#include <iostream>
#include <string>
using namespace std;

class Badge {
    const int id;
    string role;
public:
    Badge(int badgeId, string r) : id(badgeId), role(r) {}
    void show() const { cout << "#" << id << " [" << role << "]" << endl; }
};

int main() {
    Badge b(101, "Admin");
    b.show();
    return 0;
}`,
    cppInputOutput: { input: 'Badge(101, "Admin")', output: '#101 [Admin]' },
    codeExplanations: [{ statement: ': id(badgeId), role(r)', detail: 'Required to initialize `const int id` and constructs `role` in 1 step.' }],
    dryRun: { sampleInput: '101, Admin', steps: [{ step: '1', variables: 'id=101, role="Admin"', state: 'Direct Init', note: 'const field initialized before ctor body' }], finalOutput: '#101 [Admin]' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Saves redundant default ctor + assignment.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Constructs members directly in-place.' },
    commonMistakes: ['Putting `: b(a), a(10)` when `b` is declared BEFORE `a` in the class—`b` tries reading uninitialized `a`!'],
    interviewQuestions: [{ question: 'In what order do members initialize in a C++ constructor initializer list?', answer: 'Strictly in the order the members are DECLARED inside the class body, NOT the order written in the `: list`!' }],
    mcq: [{ id: 'mcq-il-1', question: 'Which member type CANNOT be initialized inside the constructor `{ ... }` body and MUST use `: field(val)`?', options: ['int', 'double', 'const int or int&', 'bool'], correctIndex: 2, explanation: '`const` fields and reference members cannot be reassigned inside `{}`.' }],
    practicePrompts: [{ id: 'pp-il-1', question: 'Fix declaration order if `int b; int a;` are initialized by `: a(5), b(a)`.', hint: 'Declare `int a;` BEFORE `int b;` in the class!', solution: 'Reorder class fields to `int a; int b;`.' }],
    revisionNotes: ['Mandatory for `const`, `&`, and non-default member/base classes; follows class declaration order.'],
  }),
];

export const OOPS_MODULE6_TOPICS: TopicDefinition[] = [
  makeOopTopic({
    id: 'oop-operator-overloading-basics',
    moduleNumber: 6,
    title: 'Operator Overloading',
    shortTitle: 'Operator Overloading Rules',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['operator Keyword', 'Overloadable vs Forbidden Operators', 'Arity & Precedence Preserved'],
    learningObjectives: [
      'Understand how C++ lets user-defined types use natural syntax (`+`, `==`, `<<`) cleanly.',
      'Recall the 5 operators that CANNOT be overloaded (`::`, `.`, `.*`, `?:`, `sizeof`).',
    ],
    whatIsIt:
      'Operator overloading gives special user-defined meanings to C++ operators (`+`, `-`, `==`, `<<`, `[]`) when applied to class/struct operands.',
    definition:
      'Implemented as functions named `operator@` (member or friend), operator overloading preserves original operator precedence, associativity, and operand count (arity).',
    whyNeedIt:
      'Mathematical types (`Complex`, `Matrix`, `Vector2D`) become clean and idiomatic: `c = a + b` reads cleanly instead of `c = a.add(b)`.',
    detailedExplanation: [
      'CANNOT overload: Scope resolution (`::`), Member access (`.`), Pointer-to-member (`.*`), Ternary (`?:`), and `sizeof` (`typeid`).',
      'Member vs Friend: At least one operand MUST be a user-defined type (you cannot overload `int + int`).',
      'Keep semantics intuitive—never overload `+` to perform subtraction!',
    ],
    syntax: `class Counter {
    int v;
public:
    Counter(int x = 0) : v(x) {}
    bool operator==(const Counter& o) const { return v == o.v; }
};`,
    workingPrinciple: ['Compiler translates `a == b` cleanly into `a.operator==(b)`.'],
    realWorldAnalogy: 'Teaching a calculator button (`+`) how to combine durations ("1h 40m + 0h 30m = 2h 10m") cleanly.',
    diagramNote: 'Syntax `a == b` routes directly to `a.operator==(b)`.',
    algorithmSteps: ['Define `operator==` on Point.', 'Compare `p1 == p2`.'],
    cppCode: `#include <iostream>
using namespace std;

class Point {
    int x, y;
public:
    Point(int a = 0, int b = 0) : x(a), y(b) {}
    bool operator==(const Point& o) const {
        return x == o.x && y == o.y;
    }
};

int main() {
    Point p1(3, 4), p2(3, 4);
    cout << "Equal? " << (p1 == p2 ? "Yes" : "No") << endl;
    return 0;
}`,
    cppInputOutput: { input: 'p1(3,4), p2(3,4)', output: 'Equal? Yes' },
    codeExplanations: [{ statement: 'bool operator==(const Point& o) const', detail: 'Maps `p1 == p2` to coordinate equality cleanly.' }],
    dryRun: { sampleInput: '(3,4)==(3,4)', steps: [{ step: '1', variables: '3==3 && 4==4', state: 'True', note: 'Returns true -> Yes' }], finalOutput: 'Equal? Yes' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Resolved statically at compile time.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'No extra object allocated.' },
    commonMistakes: ['Attempting to invent brand-new operator symbols (like `**`) or overload `::` / `.`.'],
    interviewQuestions: [{ question: 'Which C++ operators cannot be overloaded?', answer: 'Scope `::`, dot `.`, pointer-to-member `.*`, ternary `?:`, `sizeof`, and `typeid`.' }],
    mcq: [{ id: 'mcq-oo-1', question: 'Which operator CANNOT be overloaded in C++?', options: ['+', '<<', '[]', '::'], correctIndex: 3, explanation: 'Scope resolution `::` operates strictly at compile time and cannot be overloaded.' }],
    practicePrompts: [{ id: 'pp-oo-1', question: 'Implement `operator!=` cleanly in terms of `operator==`.', hint: 'Return `!(*this == other)`.', solution: 'bool operator!=(const Point& o) const { return !(*this == o); }' }],
    revisionNotes: ['Precedence/arity cannot change; cannot overload `::`, `.`, `.*`, `?:`, `sizeof`.'],
  }),

  makeOopTopic({
    id: 'oop-unary-operator-overloading',
    moduleNumber: 6,
    title: 'Unary Operator Overloading',
    shortTitle: 'Unary Overloading (++ / -)',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['Prefix ++obj', 'Postfix obj++ Dummy int', 'Unary Negation -obj'],
    learningObjectives: [
      'Implement unary operators (`++`, `--`, `-`) as member or friend functions.',
      'Distinguish prefix (`Class& operator++()`) from postfix (`Class operator++(int)`).',
    ],
    whatIsIt:
      'Unary operator overloading customizes single-operand operators (`++`, `--`, unary `-`, `!`) on class objects.',
    definition:
      'Member prefix `T& operator++()` increments and returns `*this` by reference; postfix `T operator++(int)` takes an unused dummy `int` parameter to return the old copy before incrementing.',
    whyNeedIt:
      'Essential for smart iterators (`++it`), counters, and vector negation (`-vec`).',
    detailedExplanation: [
      'Why does prefix return `T&` while postfix returns `T` by value? Because `++x` returns the incremented object itself (`O(1)`!), while `x++` must snapshot & return the BEFORE copy!',
      'Notice the dummy `int` in `operator++(int)` is NEVER passed an integer by the caller—it exists solely as a syntactic marker for postfix overload resolution.',
    ],
    syntax: `Counter& operator++() { ++val; return *this; }        // Prefix ++c
Counter operator++(int) { Counter t = *this; ++val; return t; } // Postfix c++`,
    workingPrinciple: ['`++c` resolves to 0-arg member; `c++` resolves to dummy-`int` member.'],
    realWorldAnalogy: 'Reading an odometer: prefix adds 1 km then reads the dial; postfix notes the old reading, clicks forward 1 km, and hands back the old note.',
    diagramNote: 'Prefix ++c returns updated reference; Postfix c++ clones old state then increments.',
    algorithmSteps: ['Start StepCounter at 5.', 'Print postfix `c++` (shows 5, updates to 6).', 'Print prefix `++c` (updates to 7, shows 7).'],
    cppCode: `#include <iostream>
using namespace std;

class Counter {
    int n;
public:
    Counter(int v = 0) : n(v) {}
    Counter& operator++() { ++n; return *this; }
    Counter operator++(int) { Counter old = *this; ++n; return old; }
    int val() const { return n; }
};

int main() {
    Counter c(5);
    Counter old = c++;
    Counter now = ++c;
    cout << "c++ gave " << old.val() << ", ++c gave " << now.val() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Counter c(5)', output: 'c++ gave 5, ++c gave 7' },
    codeExplanations: [{ statement: 'Counter operator++(int)', detail: 'Dummy `int` distinguishes postfix `c++` from prefix `++c`.' }],
    dryRun: {
      sampleInput: 'Counter c(5)',
      steps: [
        { step: '1', variables: 'old=5, c=6', state: 'Postfix c++', note: 'Returned pre-increment copy 5, c became 6' },
        { step: '2', variables: 'now=7, c=7', state: 'Prefix ++c', note: 'Incremented c to 7 and returned c' },
      ],
      finalOutput: 'c++ gave 5, ++c gave 7',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Prefix avoids temporary object copy.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Postfix constructs one temporary copy.' },
    commonMistakes: ['Writing `++it` vs `it++` blindly on complex iterators—always prefer prefix `++it` when you do not need the old copy!'],
    interviewQuestions: [{ question: 'Why is `++it` preferred over `it++` in C++ loops for heavy iterators?', answer: '`++it` mutates in place returning a reference (`O(1)`), whereas `it++` constructs and returns a temporary clone.' }],
    mcq: [{ id: 'mcq-uoo-1', question: 'What is the purpose of the `(int)` parameter in `Counter operator++(int)`?', options: ['Adds that integer to the counter', 'Syntactic marker distinguishing postfix `c++` from prefix `++c`', 'Returns an integer', 'Enables recursion'], correctIndex: 1, explanation: 'The dummy `int` parameter signals postfix operator overloading.' }],
    practicePrompts: [{ id: 'pp-uoo-1', question: 'Implement unary minus `Counter operator-() const` returning `Counter(-n)`.', hint: 'Mark it `const` so the original Counter stays unchanged.', solution: 'Counter operator-() const { return Counter(-n); }' }],
    revisionNotes: ['Prefix: `T& operator++()`; Postfix: `T operator++(int)` returns old copy.'],
  }),

  makeOopTopic({
    id: 'oop-binary-operator-overloading',
    moduleNumber: 6,
    title: 'Binary Operator Overloading',
    shortTitle: 'Binary Overloading (+ / <<)',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    subtopics: ['Member Binary Operator', 'Friend Binary Operator', 'Complex Addition', 'Stream << Overload'],
    learningObjectives: [
      'Overload binary operators (`+`, `-`, `*`) using member functions (`const T& rhs`) and friend functions.',
      'Understand why `operator<<` MUST be a non-member (usually friend) function.',
    ],
    whatIsIt:
      'Binary operator overloading defines how two-operand expressions (`a + b`, `cout << a`) evaluate on user-defined classes.',
    definition:
      'As a member function `T operator+(const T& rhs) const`, left operand is `*this` and right is `rhs`; as a friend `friend T operator+(const T& lhs, const T& rhs)`, both operands are explicit arguments.',
    whyNeedIt:
      'Supports natural composition `c3 = c1 + c2` AND symmetric expressions like `5 + complexNum` or `cout << complexNum` where the left operand is NOT your class!',
    detailedExplanation: [
      'When writing `a + b` as a member, `a` MUST be an object of your class (`a.operator+(b)`).',
      'For `cout << c` (left operand is `ostream&`) or `2 + c` (left operand is `int`), a non-member/friend operator MUST be used!',
      'Always mark arithmetic member operators `const` (`c1 + c2` must NOT mutate `c1`!).',
    ],
    syntax: `Complex operator+(const Complex& r) const {
    return Complex(re + r.re, im + r.im);
}`,
    workingPrinciple: ['Maps `c1 + c2` cleanly to `c1.operator+(c2)` returning a new sum Complex object.'],
    realWorldAnalogy: 'Adding two complex vectors cleanly by adding horizontal components and vertical components into a new resultant vector.',
    diagramNote: 'c1 (3+4i) + c2 (1+2i) -> c1.operator+(c2) -> c3 (4+6i).',
    algorithmSteps: ['Define `Complex(re, im)` and `operator+`.', 'Compute `Complex sum = a + b`.', 'Print result cleanly.'],
    cppCode: `#include <iostream>
using namespace std;

class Complex {
public:
    int re, im;
    Complex(int r = 0, int i = 0) : re(r), im(i) {}
    Complex operator+(const Complex& o) const {
        return Complex(re + o.re, im + o.im);
    }
};

int main() {
    Complex a(3, 4), b(1, 2);
    Complex c = a + b;
    cout << c.re << "+" << c.im << "i" << endl;
    return 0;
}`,
    cppInputOutput: { input: '(3+4i) + (1+2i)', output: '4+6i' },
    codeExplanations: [{ statement: 'Complex operator+(const Complex& o) const', detail: 'Combines `*this` with `o` without mutating either operand.' }],
    dryRun: { sampleInput: '(3+4i)+(1+2i)', steps: [{ step: '1', variables: 're=4, im=6', state: 'Summed', note: 'Returned fresh Complex(4, 6)' }], finalOutput: '4+6i' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Constant arithmetic additions.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Constructs one result Complex object.' },
    commonMistakes: ['Mutating `this->re += o.re` inside `operator+` instead of `operator+=` (`c1 + c2` should NEVER corrupt `c1`!).'],
    interviewQuestions: [{ question: 'Why cannot `operator<<` be overloaded as a member of your `Complex` class?', answer: 'Because in `cout << c`, the left operand is `std::ostream&` (`cout`), not `Complex`—as a member of `Complex` it would force backward syntax `c << cout`!' }],
    mcq: [{ id: 'mcq-boo-1', question: 'Inside a member binary operator `Complex operator+(const Complex& rhs)`, how many explicit parameters are listed in `(...)`?', options: ['Zero', 'One (right-hand operand)', 'Two (lhs and rhs)', 'Three'], correctIndex: 1, explanation: 'The left-hand operand is passed implicitly via `*this`.' }],
    practicePrompts: [{ id: 'pp-boo-1', question: 'Implement `Complex operator*(const Complex& o) const`.', hint: '`(a+bi)(c+di) = (ac - bd) + (ad + bc)i`.', solution: 'return Complex(re*o.re - im*o.im, re*o.im + im*o.re);' }],
    revisionNotes: ['Member binary op takes 1 arg (`*this` is LHS); Friend binary op takes 2 args (required for `<<` / `2 + obj`).'],
  }),

  makeOopTopic({
    id: 'oop-type-conversions',
    moduleNumber: 6,
    title: 'Type Conversions: Basic to Class Type & Class to Basic Type',
    shortTitle: 'Class Type Conversions',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    subtopics: ['Conversion Constructor', 'Conversion Operator operator T()', 'explicit Prevention'],
    learningObjectives: [
      'Convert primitive types into class objects using single-argument conversion constructors.',
      'Convert class objects back into primitives using conversion operators (`operator int()`).',
    ],
    whatIsIt:
      'C++ enables seamless conversions between built-in primitives (`int`, `double`) and user-defined classes via conversion constructors and conversion operator functions.',
    definition:
      'Basic-to-Class uses a 1-arg constructor `Duration(int mins)`; Class-to-Basic uses a member conversion operator `operator int() const` (no return type written!).',
    whyNeedIt:
      'Makes domain wrappers (like `Duration`, `Meters`, `StringWrapper`) integrate naturally with arithmetic/API functions expecting primitives or vice versa.',
    detailedExplanation: [
      'Basic -> Class (`Duration d = 90;`): Compiler invokes `Duration(int)` automatically unless marked `explicit`.',
      'Class -> Basic (`int total = d;`): Compiler invokes `Duration::operator int() const`. Notice `operator int()` has NO return type before `operator` because `int` IS the return type!',
      'In modern C++, marking `explicit operator int() const` prevents accidental silent conversions while allowing `static_cast<int>(d)`.',
    ],
    syntax: `class Duration {
    int mins;
public:
    Duration(int m) : mins(m) {}        // int -> Duration
    operator int() const { return mins; } // Duration -> int
};`,
    workingPrinciple: ['Conversion constructors construct objects from primitives; conversion functions unwrap objects back to primitives.'],
    realWorldAnalogy: 'Automatic currency conversion: inserting 90 cents builds a `Money` coin pouch, and tapping the pouch reports `90` cents.',
    diagramNote: '90 (int) --ctor--> Duration(1h 30m) --operator int()--> 90 (int).',
    algorithmSteps: ['Convert `int 95` to `Duration`.', 'Extract total minutes back via `int m = d;`.'],
    cppCode: `#include <iostream>
using namespace std;

class Duration {
    int hrs, mins;
public:
    Duration(int totalMins = 0) {
        hrs = totalMins / 60;
        mins = totalMins % 60;
    }
    operator int() const { return hrs * 60 + mins; }
    void show() const { cout << hrs << "h " << mins << "m"; }
};

int main() {
    Duration d = 95; // Basic (int) -> Class (Duration)
    int back = d;    // Class (Duration) -> Basic (int)
    d.show();
    cout << " = " << back << " mins" << endl;
    return 0;
}`,
    cppInputOutput: { input: 'totalMins=95', output: '1h 35m = 95 mins' },
    codeExplanations: [{ statement: 'Duration d = 95;', detail: 'Invokes single-arg conversion constructor automatically.' }, { statement: 'int back = d;', detail: 'Invokes `operator int() const` returning 95.' }],
    dryRun: {
      sampleInput: '95 mins',
      steps: [
        { step: '1', variables: 'hrs=1, mins=35', state: 'Basic -> Class', note: '95 split into 1h 35m' },
        { step: '2', variables: 'back=95', state: 'Class -> Basic', note: 'operator int() computes 60+35=95' },
      ],
      finalOutput: '1h 35m = 95 mins',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Constant arithmetic conversion.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Fixed fields.' },
    commonMistakes: ['Writing a return type on `int operator int()` -> syntax error! (No return type allowed before `operator`).'],
    interviewQuestions: [{ question: 'Why do modern C++ guidelines mark conversion operators `explicit operator bool()`?', answer: 'Allows safe `if (ptr)` truthiness checks while blocking unintended arithmetic like `ptr + 5`!' }],
    mcq: [{ id: 'mcq-tc-1', question: 'Which signature converts a `Meters` object into a `double`?', options: ['double convert()', 'operator double() const', 'double operator double()', 'void operator()'], correctIndex: 1, explanation: 'Conversion operators omit return type before `operator` (`operator TargetType() const`).' }],
    practicePrompts: [{ id: 'pp-tc-1', question: 'Explain Class-to-Class conversion in one sentence.', hint: 'Can happen via destination constructor OR source `operator DestClass()`.', solution: 'Use a constructor in destination class taking `const Src&`, or an `operator Dest()` in source class.' }],
    revisionNotes: ['Basic->Class = 1-arg constructor; Class->Basic = `operator T() const` (use `explicit` to stay safe).'],
  }),
];
