import { CustomExercise, GFGResource, LeetCodeProblem, TopicResourceEntry } from '../../types/syllabus';

interface ModuleResourceMeta {
  gfg: GFGResource[];
  note: string;
  exercises: CustomExercise[];
  leetcode?: LeetCodeProblem[];
}

const MODULE_META: Record<number, ModuleResourceMeta> = {
  1: {
    note: 'Core C++ & OOP fundamentals — focus on GFG C++ Class/Object tutorials, memory separation, and encapsulation exercises rather than unrelated algorithmic puzzles.',
    gfg: [
      { title: 'Learn More – C++ Classes and Objects (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/cpp-classes-and-objects/' },
      { title: 'GFG Search – C++ OOP, Access Modifiers & Static', kind: 'Search', url: 'https://www.geeksforgeeks.org/?s=cpp+classes+objects+static' },
    ],
    exercises: [
      { title: 'Design a BankAccount Class', kind: 'Class Design', prompt: 'Create a BankAccount class keeping balance private with deposit(), withdraw(), and static activeAccountCount.', solutionHint: 'Use a static int count initialized to 0 outside the class; validate amt > 0 before mutating balance.' },
      { title: 'Struct vs Union Memory Prediction', kind: 'Output Prediction', prompt: 'Predict sizeof(struct { int a; double b; }) vs sizeof(union { int a; double b; }).', solutionHint: 'Struct sums fields + alignment padding (~16B); union reserves max field size (8B).' },
    ],
  },
  2: {
    note: 'Functions, Overloading & Friend Mechanics — practice parameter-passing modes, overload resolution, and friend authorization.',
    gfg: [
      { title: 'Learn More – Function Overloading & Default Args (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/cpp-classes-and-objects/' },
      { title: 'GFG Search – Friend Class, Inline & Call by Reference', kind: 'Search', url: 'https://www.geeksforgeeks.org/?s=friend+function+inline+cpp' },
    ],
    exercises: [
      { title: 'Fix Ambiguous Default Parameter Overload', kind: 'Debugging', prompt: 'Why does having both void log(int a) and void log(int a, int b = 0) fail on log(5)?', solutionHint: 'Both overloads accept 1 argument—remove the 1-arg duplicate when using default parameters.' },
      { title: 'Three-Way Swap Comparison', kind: 'C++ Coding', prompt: 'Write swapByValue, swapByAddress, and swapByReference and inspect original values in main().', solutionHint: 'Only Address (*p) and Reference (&r) mutate caller state.' },
    ],
  },
  3: {
    note: 'C++ Pointers, References, Strings & 2D Arrays — master memory addresses, nullptr discipline, and std::string APIs safely.',
    gfg: [
      { title: 'Learn More – Pointers and References in C++ (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/pointers-and-references-in-c/' },
      { title: 'Pointers vs References in C++ (GFG)', kind: 'Worked Example', url: 'https://www.geeksforgeeks.org/pointers-vs-references-in-c/' },
      { title: 'C++ std::string Class & Applications (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/c-string-class-and-its-applications/' },
    ],
    exercises: [
      { title: 'Eliminate Dangling & Wild Pointers', kind: 'Debugging', prompt: 'Spot why `int* p = new int(7); delete p; cout << *p;` causes UB and fix it cleanly.', solutionHint: 'Reset `p = nullptr;` right after `delete p;` and always guard with `if (p)` before dereference.' },
      { title: 'Method Chaining with this Pointer', kind: 'Class Design', prompt: 'Design a StringBuilder class where `.append("a").append("b")` chains via `*this`.', solutionHint: 'Return `StringBuilder&` (`return *this;`) from `append()`.' },
    ],
  },
  4: {
    note: 'Persistent Data File Streams — master ios:: modes, safe EOF loops (`while (fin >> x)`), random seekg/seekp offsets, and binary POD records.',
    gfg: [
      { title: 'Learn More – File Handling in C++ Streams (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/file-handling-in-c-classes-for-file-stream-operations/' },
      { title: 'GFG Search – Random Access seekg / seekp & Binary Files', kind: 'Search', url: 'https://www.geeksforgeeks.org/?s=seekg+seekp+binary+file+cpp' },
    ],
    exercises: [
      { title: 'Fix Double Last-Line EOF Bug', kind: 'Debugging', prompt: 'A student wrote `while (!fin.eof()) { fin >> x; sum += x; }` and got the last score twice. Why?', solutionHint: '`eofbit` turns true only AFTER attempting a read past EOF; write `while (fin >> x)` instead.' },
      { title: 'Direct Record Update with seekp', kind: 'C++ Coding', prompt: 'Calculate byte offset to jump straight to Record index 4 of `struct Record { int id; double gpa; };`.', solutionHint: 'Call `f.seekp(4 * sizeof(Record), ios::beg);`.' },
    ],
  },
  5: {
    note: 'Constructors, Destructors & Initializer Lists — master object lifecycles, Rule of Three deep copying, and initialization order.',
    gfg: [
      { title: 'Learn More – Constructors, Copy Ctor & Destructors (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/cpp-classes-and-objects/' },
      { title: 'GFG Search – Copy Constructor & Initializer Lists', kind: 'Search', url: 'https://www.geeksforgeeks.org/?s=copy+constructor+initializer+list+cpp' },
    ],
    exercises: [
      { title: 'Predict Initializer List Order Output', kind: 'Output Prediction', prompt: 'Given `class X { int b, a; public: X() : a(5), b(a + 1) {} };`, why might `b` hold garbage?', solutionHint: 'Members ALWAYS initialize in declaration order (`b` before `a`), NOT initializer list order!' },
      { title: 'Implement Deep Copy Buffer', kind: 'Class Design', prompt: 'Upgrade a dynamic `IntArray` class with a custom deep-copy constructor and destructor.', solutionHint: 'Allocate `data = new int[n]` inside `IntArray(const IntArray& o)` and copy elements.' },
    ],
  },
  6: {
    note: 'Operator Overloading & Type Conversion — build natural mathematical value types and safe `explicit` conversions.',
    gfg: [
      { title: 'Learn More – Operator Overloading in C++ (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/operator-overloading-in-c/' },
      { title: 'Ways of Operator Overloading (GFG)', kind: 'Worked Example', url: 'https://www.geeksforgeeks.org/different-ways-of-operator-overloading-in-c/' },
      { title: 'Input/Output << Overloading in C++ (GFG)', kind: 'Worked Example', url: 'https://www.geeksforgeeks.org/inputoutput-operators-overloading-in-c/' },
    ],
    exercises: [
      { title: 'Prefix vs Postfix Overloading Signature', kind: 'Output Prediction', prompt: 'Contrast `++c` vs `c++` return values and dummy `int` parameter purpose.', solutionHint: 'Prefix returns `T&` (`return *this;`); Postfix (`operator++(int)`) snapshots old value and returns by value.' },
      { title: 'Overload operator+ and operator== for Fraction', kind: 'Class Design', prompt: 'Implement `Fraction(num, den)` supporting `a + b` and `a == b`.', solutionHint: 'Keep both operators `const` so operands do not mutate.' },
    ],
  },
  7: {
    note: 'C++ Inheritance Hierarchies — master access visibility modes, diamond virtual base resolution, and Composition vs Inheritance.',
    gfg: [
      { title: 'Learn More – Inheritance in C++ (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/inheritance-in-c/' },
      { title: 'GFG Search – Virtual Base Class & Composition in C++', kind: 'Search', url: 'https://www.geeksforgeeks.org/?s=virtual+base+class+diamond+problem+cpp' },
    ],
    exercises: [
      { title: 'Resolve Diamond Ambiguity', kind: 'Debugging', prompt: 'A developer derived `AllInOne` from `Printer` and `Scanner` inheriting `Device`, hitting ambiguous `Device::id`. Fix it cleanly.', solutionHint: 'Add `virtual public Device` on BOTH intermediate classes `Printer` and `Scanner`.' },
      { title: 'Ctor & Dtor Execution Order Trace', kind: 'Output Prediction', prompt: 'Trace construction & destruction across `A -> B -> C`.', solutionHint: 'Construct: A, B, C; Destruct: ~C, ~B, ~A.' },
    ],
  },
  8: {
    note: 'Dynamic Memory & Polymorphism — master `new`/`delete`, virtual destructors, vtable dispatch, and abstract interfaces.',
    gfg: [
      { title: 'Learn More – new & delete Operators in C++ (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/new-and-delete-operators-in-cpp-for-dynamic-memory/' },
      { title: 'Virtual Functions & vtable Dispatch (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/virtual-functions-in-c/' },
      { title: 'Pure Virtual Functions & Abstract Classes (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/pure-virtual-functions-and-abstract-classes-in-cpp/' },
    ],
    exercises: [
      { title: 'Design Abstract Payment Interface', kind: 'Class Design', prompt: 'Create abstract `Payment` with pure virtual `pay(double)` and virtual destructor; implement `Card` & `UPI`.', solutionHint: 'Hold `vector<Payment*>` and call `g->pay(100)` polymorphically then `delete` cleanly.' },
      { title: 'Spot Non-Virtual Destructor Leak', kind: 'Debugging', prompt: 'Why does `Base* p = new DerivedWithBuffer(); delete p;` leak `Derived`’s buffer?', solutionHint: 'Without `virtual ~Base()`, only `~Base()` runs! Always add `virtual ~Base()`. ' },
    ],
  },
  9: {
    note: 'Exceptions, Generic Templates & STL — combine safe error propagation, compile-time generics, and STL Vector/List internals.',
    gfg: [
      { title: 'Learn More – Exception Handling in C++ (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/exception-handling-in-c/' },
      { title: 'Generics & Templates in C++ (GFG)', kind: 'Tutorial', url: 'https://www.geeksforgeeks.org/generics-in-c/' },
      { title: 'std::vector in C++ STL (GFG)', kind: 'Worked Example', url: 'https://www.geeksforgeeks.org/vector-in-cpp-stl/' },
      { title: 'std::list in C++ STL (GFG)', kind: 'Worked Example', url: 'https://www.geeksforgeeks.org/list-cpp-stl/' },
    ],
    exercises: [
      { title: 'Order Catch Handlers Properly', kind: 'Debugging', prompt: 'Why should `catch (...)` always appear last and Derived exceptions before Base exceptions?', solutionHint: 'C++ picks the FIRST matching catch top-down; a Base/`(...)` block at top shadows handlers beneath it.' },
      { title: 'Generic Stack<T> Class Template', kind: 'C++ Coding', prompt: 'Build a reusable `template<typename T> class SafeStack` throwing `"Underflow"` when popped empty.', solutionHint: 'Wrap `vector<T>` internally and check `if (data.empty()) throw ...`.' },
    ],
  },
};

export function getOopTopicResource(topicId: string, moduleNumber: number, topicTitle: string, difficulty: 'Beginner' | 'Intermediate' | 'Advanced'): TopicResourceEntry {
  const meta = MODULE_META[moduleNumber] ?? MODULE_META[1];
  const leetcode: LeetCodeProblem[] = [];

  if (topicId === 'oop-stl-list' || topicId === 'oop-stl-containers') {
    leetcode.push({
      id: 'design-linked-list',
      title: 'Design Linked List',
      difficulty: 'Medium',
      relatedConcept: 'Self-Referential Classes & STL List',
      relevance: 'Applies doubly-linked node class design directly.',
      url: 'https://leetcode.com/problems/design-linked-list/',
    });
  } else if (topicId === 'oop-stl-vector' || topicId === 'oop-stl-algorithms') {
    leetcode.push({
      id: 'sort-an-array',
      title: 'Sort an Array',
      difficulty: 'Medium',
      relatedConcept: 'STL Containers & Algorithms',
      relevance: 'Connects std::vector storage with generic sorting algorithms.',
      url: 'https://leetcode.com/problems/sort-an-array/',
    });
  }

  return {
    topicId,
    subjectId: 'oops',
    unitId: `oops-module-${moduleNumber}`,
    topicTitle,
    difficulty,
    prerequisites: [],
    relatedTopics: [],
    gfgLinks: meta.gfg,
    leetcodeProblems: leetcode,
    customExercises: meta.exercises,
    conceptualNote: meta.note,
  };
}
