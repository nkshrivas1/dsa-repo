import { TopicDefinition } from '../../../types/syllabus';
import { makeOopTopic } from './factory';

export const OOPS_MODULE8_TOPICS: TopicDefinition[] = [
  makeOopTopic({
    id: 'oop-new-delete',
    moduleNumber: 8,
    title: 'Dynamic Memory Allocation Using new and delete Operators',
    shortTitle: 'new & delete Operators',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['Heap vs Stack', 'new / delete Scalar', 'new[] / delete[] Array', 'malloc vs new'],
    learningObjectives: [
      'Allocate and free scalar objects and dynamic arrays cleanly using `new`/`delete` and `new[]`/`delete[]`.',
      'Explain why `new` is superior to C `malloc()` for C++ objects (invokes constructors & returns typed pointers).',
    ],
    whatIsIt:
      '`new` dynamically allocates memory from the Heap free store and constructs the object, while `delete` invokes its destructor and returns the memory to the allocator.',
    definition:
      '`T* p = new T(args);` allocates `sizeof(T)` bytes on the heap and runs `T(args)`; `delete p;` runs `~T()` and frees memory (`delete[]` for `new[]`).',
    whyNeedIt:
      'Allows objects and arrays whose size or lifetime isn’t fixed at compile time (and outlives local function stack frames) cleanly with constructor/destructor support.',
    detailedExplanation: [
      'Unlike C `malloc()`, C++ `new`: (1) automatically computes `sizeof(T)`, (2) returns typed `T*` without casting, (3) executes constructors, and (4) throws `std::bad_alloc` on exhaustion rather than silently returning `NULL` (unless `new(nothrow)` is used).',
      'Always match `new` <-> `delete` and `new[]` <-> `delete[]` — never mix `malloc` with `delete` or `new` with `free`.',
    ],
    syntax: `int* p = new int(42);
delete p; p = nullptr;

int* arr = new int[5]{1, 2, 3, 4, 5};
delete[] arr; arr = nullptr;`,
    workingPrinciple: ['OS/allocator claims heap block -> constructor initializes -> delete destroys & releases block.'],
    realWorldAnalogy: 'Renting storage lockers on demand (`new`) and returning the key at checkout (`delete`) rather than carrying fixed-size pockets (`stack`).',
    diagramNote: 'Stack pointer points to Heap allocation via new; released cleanly via delete.',
    algorithmSteps: ['Allocate int and array on heap.', 'Use values.', 'Free both cleanly and reset to nullptr.'],
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int* num = new int(99);
    int* arr = new int[3]{10, 20, 30};
    cout << "Scalar=" << *num << ", arr[1]=" << arr[1] << endl;
    delete num;
    delete[] arr;
    return 0;
}`,
    cppInputOutput: { input: 'new int(99), new int[3]{10,20,30}', output: 'Scalar=99, arr[1]=20' },
    codeExplanations: [{ statement: 'delete num; delete[] arr;', detail: 'Matches scalar delete with scalar new and array delete[] with new[].' }],
    dryRun: { sampleInput: 'num=99, arr=[10,20,30]', steps: [{ step: '1', variables: '*num=99, arr[1]=20', state: 'Heap Live', note: 'Constructed on free store' }, { step: '2', variables: 'freed', state: 'Deallocated', note: 'Memory reclaimed cleanly' }], finalOutput: 'Scalar=99, arr[1]=20' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Heap allocator lookup + ctor.' },
    spaceComplexity: { auxiliary: 'Heap O(n)', explanation: 'Allocated dynamically for n items.' },
    commonMistakes: ['Calling `delete arr` instead of `delete[] arr` on dynamic arrays—skipping destructors for elements `1..n-1`!'],
    interviewQuestions: [{ question: 'Key differences between `new` and `malloc`?', answer: '`new` is a C++ operator that runs constructors, computes size automatically, returns typed `T*`, and throws `bad_alloc`; `malloc` is a C library function returning raw uninitialized `void*`.' }],
    mcq: [{ id: 'mcq-nd-1', question: 'Which operator pair properly releases `Student* batch = new Student[4];`?', options: ['free(batch);', 'delete batch;', 'delete[] batch;', '~Student(batch);'], correctIndex: 2, explanation: '`delete[]` invokes `~Student()` on all 4 elements before freeing the block.' }],
    practicePrompts: [{ id: 'pp-nd-1', question: 'Why does `std::make_unique<Student>()` make modern C++ safer than raw `new`/`delete`?', hint: 'Exceptions between `new` and `delete` skip manual `delete`!', solution: 'Smart pointers wrap ownership inside RAII stack objects that auto-delete cleanly.' }],
    revisionNotes: ['Match `new` <-> `delete` and `new[]` <-> `delete[]`; prefer `unique_ptr` / `vector` in modern C++.'],
  }),

  makeOopTopic({
    id: 'oop-virtual-destructors',
    moduleNumber: 8,
    title: 'Virtual Destructors',
    shortTitle: 'Virtual Destructors',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['Polymorphic Deletion', 'virtual ~Base()', 'Derived Resource Leak Fix'],
    learningObjectives: [
      'Demonstrate why deleting a Derived object through `Base* ptr` requires a `virtual` destructor on Base.',
    ],
    whatIsIt:
      'A virtual destructor (`virtual ~Base()`) ensures that deleting a polymorphic Derived object through a `Base*` pointer executes `~Derived()` first before `~Base()`.',
    definition:
      'Declaring `virtual ~Base()` routes `delete basePtr;` through the runtime vtable so the dynamic Derived destructor runs cleanly instead of only `~Base()`.',
    whyNeedIt:
      'Without `virtual` on `~Base()`, `delete basePtr` triggers partial destruction (undefined behavior) and leaks every heap buffer/file owned by Derived!',
    detailedExplanation: [
      'Rule of Thumb: Whenever a class has ANY `virtual` function (meaning it is intended as a polymorphic Base), ALWAYS give it a `virtual` destructor (`virtual ~Base() = default;`).',
    ],
    syntax: `class Base {
public:
    virtual ~Base() { cout << "~Base"; }
};
class Derived : public Base {
public:
    ~Derived() override { cout << "~Derived "; }
};`,
    workingPrinciple: ['`delete basePtr` inspects `__vptr` -> invokes `~Derived()`, which then chains automatically into `~Base()`.'],
    realWorldAnalogy: 'Hiring a specialized hazmat demolition crew (`~Derived`) via a generic contractor phone number (`Base*`) rather than tearing down only the outer fence (`~Base`).',
    diagramNote: 'Base* s -> Derived vptr -> dispatches ~Derived() before ~Base() cleanly.',
    algorithmSteps: ['Allocate `Base* p = new Derived()`.', 'Execute `delete p;`.', 'Verify BOTH `~Derived` and `~Base` execute.'],
    cppCode: `#include <iostream>
using namespace std;

class Base {
public:
    virtual ~Base() { cout << "~Base" << endl; }
};

class Derived : public Base {
public:
    ~Derived() override { cout << "~Derived -> "; }
};

int main() {
    Base* ptr = new Derived();
    delete ptr;
    return 0;
}`,
    cppInputOutput: { input: 'Base* ptr = new Derived(); delete ptr;', output: '~Derived -> ~Base' },
    codeExplanations: [{ statement: 'virtual ~Base()', detail: 'Guarantees `delete ptr` finds `Derived::~Derived()` via vtable dispatch.' }],
    dryRun: { sampleInput: 'delete ptr', steps: [{ step: '1', variables: 'dispatch=~Derived', state: 'Virtual Dtor', note: 'Runs ~Derived then chains ~Base' }], finalOutput: '~Derived -> ~Base' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Single vtable lookup.' },
    spaceComplexity: { auxiliary: 'vptr overhead', explanation: 'Shares existing class vtable.' },
    commonMistakes: ['Making a polymorphic Base class with virtual methods while leaving `~Base()` non-virtual!'],
    interviewQuestions: [{ question: 'Can a constructor be `virtual` in C++? Why or why not?', answer: 'No! A virtual call needs an already-constructed `vptr` inside the object, which only exists AFTER constructors begin running.' }],
    mcq: [{ id: 'mcq-vd-1', question: 'What happens when `Base* p = new Derived(); delete p;` executes if `~Base()` is NOT virtual?', options: ['Both ~Derived and ~Base run safely', 'Only ~Base runs (undefined behavior / leaks Derived resources!)', 'Compile error', 'Destructors run twice'], correctIndex: 1, explanation: 'Non-virtual destructor dispatches statically on `Base*`, skipping `~Derived()`!' }],
    practicePrompts: [{ id: 'pp-vd-1', question: 'Why is `virtual ~Base() = default;` idiomatic in C++11+?', hint: 'Cleanly creates a virtual destructor with zero boilerplate.', solution: 'Ensures polymorphic cleanup while keeping compiler-generated destructor semantics.' }],
    revisionNotes: ['If a class is meant to be inherited polymorphically (`virtual` methods), ALWAYS write `virtual ~Base()`.'],
  }),

  makeOopTopic({
    id: 'oop-compile-time-polymorphism',
    moduleNumber: 8,
    title: 'Compile-time Polymorphism',
    shortTitle: 'Compile-time Polymorphism',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['Function Overloading', 'Operator Overloading', 'Templates', 'Static Binding'],
    learningObjectives: [
      'Identify the mechanisms providing compile-time (static) polymorphism in C++.',
      'Compare compile-time zero-overhead resolution vs runtime vtable dispatch.',
    ],
    whatIsIt:
      'Compile-time (static) polymorphism resolves which function or operator implementation to call strictly during compilation rather than at runtime.',
    definition:
      'Achieved via Function Overloading, Operator Overloading, and Templates—yielding zero runtime indirection (`vtable`) overhead.',
    whyNeedIt:
      'High-frequency code (graphics math, STL `sort`) achieves polymorphic ergonomics AND maximum inline CPU speed simultaneously!',
    detailedExplanation: [
      'Compiler knows exact argument types at the call site and binds the direct function address cleanly (Early Binding).',
    ],
    syntax: `template <typename T>
T add(T a, T b) { return a + b; } // Compile-time generic`,
    workingPrinciple: ['Compiler selects matching overload/specialization directly and emits a direct `call` or inline expansion.'],
    realWorldAnalogy: 'Pre-printing exact boarding passes at check-in instead of checking IDs at the gate.',
    diagramNote: 'Static call resolves directly at compile time without vtable lookup.',
    algorithmSteps: ['Overload `compute(int)` and `compute(double)`.', 'Verify direct compile-time selection.'],
    cppCode: `#include <iostream>
using namespace std;

int combine(int a, int b) { return a + b; }
double combine(double a, double b) { return a + b; }

int main() {
    cout << combine(3, 4) << " | " << combine(2.5, 1.5) << endl;
    return 0;
}`,
    cppInputOutput: { input: 'combine(3,4), combine(2.5,1.5)', output: '7 | 4' },
    codeExplanations: [{ statement: 'combine(3, 4) vs combine(2.5, 1.5)', detail: 'Bound directly at compile time via argument type signatures.' }],
    dryRun: { sampleInput: 'combine', steps: [{ step: '1', variables: 'int->7, double->4', state: 'Static Bound', note: 'Zero runtime vtable lookup' }], finalOutput: '7 | 4' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Can be completely inlined at `-O2`.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'No per-object `vptr` needed.' },
    commonMistakes: ['Calling it "dynamic" polymorphism when overloading/templates happen strictly at compile time.'],
    interviewQuestions: [{ question: 'List the three main C++ features that provide Compile-time Polymorphism.', answer: 'Function Overloading, Operator Overloading, and Templates.' }],
    mcq: [{ id: 'mcq-ctp-1', question: 'Which of the following is an example of Compile-time Polymorphism?', options: ['Virtual functions', 'Pure virtual functions', 'Function & Operator Overloading', 'Base pointer dispatch'], correctIndex: 2, explanation: 'Overloading and Templates resolve statically at compile time.' }],
    practicePrompts: [{ id: 'pp-ctp-1', question: 'When would you choose runtime `virtual` polymorphism over compile-time templates?', hint: 'Heterogeneous runtime containers like `vector<Shape*>` parsed from user input.', solution: 'When concrete types aren’t known until runtime.' }],
    revisionNotes: ['Compile-time = Overloading + Templates; fast direct calls, no `vptr`.'],
  }),

  makeOopTopic({
    id: 'oop-runtime-polymorphism',
    moduleNumber: 8,
    title: 'Runtime Polymorphism',
    shortTitle: 'Runtime Polymorphism',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    subtopics: ['Base* / Base& Dispatch', 'virtual + override', 'Heterogeneous Collections'],
    learningObjectives: [
      'Invoke specialized Derived behavior dynamically through a single uniform `Base*` or `Base&` interface.',
      'List all 3 prerequisites for C++ runtime polymorphism (Inheritance + `Base*`/`Base&` + `virtual`).',
    ],
    whatIsIt:
      'Runtime (dynamic) polymorphism enables a single call expression (`ptr->pay()`) on a Base pointer/reference to execute different Derived implementations chosen at runtime based on the actual object type.',
    definition:
      'Triggered when calling a `virtual` method through a `Base*` pointer or `Base&` reference pointing to a Derived instance.',
    whyNeedIt:
      'Game engines (`vector<Entity*>` calling `update()`), UI toolkits (`Widget*->draw()`), and plugins process new subclasses cleanly without modifying existing caller loops!',
    detailedExplanation: [
      'All THREE conditions must hold simultaneously: (1) Public Inheritance (`Derived : public Base`), (2) Calling via `Base*` or `Base&` (NOT value `Base b`!), (3) Base method declared `virtual`.',
    ],
    syntax: `void render(Shape& s) { s.draw(); } // calls Circle::draw or Rect::draw at runtime!`,
    workingPrinciple: ['Follows object `__vptr` to the concrete Derived vtable and invokes the overridden function slot.'],
    realWorldAnalogy: 'Pressing "Play" on a universal remote: depending on whether it’s aimed at a TV, Projector, or Speaker at runtime, the appropriate hardware responds.',
    diagramNote: 'Shape* s -> Circle instance __vptr -> Circle::vtable -> dispatches Circle::area().',
    algorithmSteps: ['Declare `virtual double area()` in Shape.', 'Override in Circle.', 'Call via `Shape* s = new Circle()`.'],
    cppCode: `#include <iostream>
using namespace std;

class Shape {
public:
    virtual double area() const { return 0; }
    virtual ~Shape() = default;
};

class Circle : public Shape {
    double r;
public:
    Circle(double rad) : r(rad) {}
    double area() const override { return 3.14 * r * r; }
};

int main() {
    Shape* s = new Circle(5);
    cout << "Runtime area = " << s->area() << endl;
    delete s;
    return 0;
}`,
    cppInputOutput: { input: 'Shape* s = new Circle(5)', output: 'Runtime area = 78.5' },
    codeExplanations: [{ statement: 's->area()', detail: 'Dispatches cleanly to `Circle::area()` even though static pointer type is `Shape*`.' }],
    dryRun: {
      sampleInput: 'Circle(5) via Shape*',
      steps: [
        { step: '1', variables: 's=0x4000 (Circle)', state: 'Upcast Bound', note: 'Static Shape* holds heap Circle' },
        { step: '2', variables: 'area()=78.5', state: 'Dynamic Dispatch', note: 'vtable selects Circle::area()' },
      ],
      finalOutput: 'Runtime area = 78.5',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Single vtable pointer indirection.' },
    spaceComplexity: { auxiliary: '1 ptr per polymorphic object', explanation: 'Hidden `__vptr` field.' },
    commonMistakes: ['Passing `Shape s` by value instead of `Shape*` or `Shape&` (causes slicing & static dispatch to `Shape::area()`!).'],
    interviewQuestions: [{ question: 'What 3 ingredients are strictly required for Runtime Polymorphism in C++?', answer: 'Inheritance, a `virtual` function in Base, and invoking it through a `Base*` pointer or `Base&` reference.' }],
    mcq: [{ id: 'mcq-rp-1', question: 'If `virtual` is omitted on `Shape::area()`, what prints for `Shape* s = new Circle(5); cout << s->area();`?', options: ['78.5', '0 (calls Shape::area statically!)', 'Compile error', 'Runtime crash'], correctIndex: 1, explanation: 'Without `virtual`, C++ uses Early Binding based on pointer type `Shape*`, calling `Shape::area()` (0).' }],
    practicePrompts: [{ id: 'pp-rp-1', question: 'Add a `Rect : public Shape` returning `w * h` and test calling `area()` through a `Shape&` parameter.', hint: 'Write `void printArea(const Shape& s)`.', solution: 'Works for both Circle and Rect with zero code changes in printArea.' }],
    revisionNotes: ['Inheritance + `virtual` + `Base*`/`Base&` = Runtime Polymorphism.'],
  }),

  makeOopTopic({
    id: 'oop-virtual-functions',
    moduleNumber: 8,
    title: 'Virtual Functions',
    shortTitle: 'Virtual Functions & vtable',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    subtopics: ['vptr & vtable Internals', 'Dynamic Dispatch Mechanics', 'Virtual Table Layout'],
    learningObjectives: [
      'Explain how compilers implement `virtual` functions under the hood using per-class `vtable` and per-object `__vptr`.',
    ],
    whatIsIt:
      'A `virtual` function is a member function declared with `virtual` in a Base class that supports dynamic runtime binding in Derived subclasses via a virtual function table (`vtable`).',
    definition:
      'Each class with virtual methods generates one static `vtable` array of function pointers; each instance embeds a hidden `__vptr` pointing to its true class’s `vtable`.',
    whyNeedIt:
      'Demystifies C++ runtime polymorphism so you know exact memory costs (`sizeof` increases by 1 pointer) and dispatch mechanics!',
    detailedExplanation: [
      'When `obj` is a `Derived`, its constructor sets `obj.__vptr = &Derived::vtable`.',
      'When `basePtr->show()` runs, generated assembly executes `(*(basePtr->__vptr[slot]))(basePtr)`!',
      'Notice the `vtable` sits ONCE per class in read-only memory; only the single `__vptr` lives inside each object.',
    ],
    syntax: `class Base {
public:
    virtual void log() { cout << "Base"; }
};`,
    workingPrinciple: ['`obj.__vptr` -> `Derived::vtable[index]` -> concrete `Derived::log` function address.'],
    realWorldAnalogy: 'A hidden ID chip (`__vptr`) inside every package pointing to that carrier’s lookup table (`vtable`) of sorting rules.',
    diagramNote: 'Instance __vptr points to Derived::vtable slot [0] -> Circle::area().',
    algorithmSteps: ['Define Base virtual method.', 'Override in Derived.', 'Call via Base* observing Derived execution.'],
    cppCode: `#include <iostream>
using namespace std;

class Logger {
public:
    virtual void write() { cout << "ConsoleLog" << endl; }
    virtual ~Logger() = default;
};

class FileLogger : public Logger {
public:
    void write() override { cout << "FileLog_Dispatched" << endl; }
};

int main() {
    FileLogger fl;
    Logger* ptr = &fl;
    ptr->write();
    return 0;
}`,
    cppInputOutput: { input: 'Logger* ptr = &fl; ptr->write()', output: 'FileLog_Dispatched' },
    codeExplanations: [{ statement: 'ptr->write();', detail: 'Follows `fl.__vptr` to `FileLogger::vtable` at runtime.' }],
    dryRun: { sampleInput: 'ptr->write()', steps: [{ step: '1', variables: '__vptr=FileLogger::vtable', state: 'vtable Lookup', note: 'Dispatched FileLogger::write()' }], finalOutput: 'FileLog_Dispatched' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Two pointer reads (`__vptr` -> slot) + indirect call.' },
    spaceComplexity: { auxiliary: 'sizeof(void*) per object', explanation: 'Hidden `__vptr` pointer per instance; `vtable` shared per class.' },
    commonMistakes: ['Expecting `virtual` on non-member or `static` functions (illegal—only non-static member functions can be virtual).'],
    interviewQuestions: [{ question: 'How much does adding the first `virtual` function increase `sizeof(EmptyClass)` on a 64-bit machine?', answer: 'From 1 byte to 8 bytes (to store the hidden `__vptr` pointer).' }],
    mcq: [{ id: 'mcq-vf-1', question: 'Where is the `vtable` stored vs the `vptr`?', options: ['Both inside every object', 'vtable once per class; vptr inside each polymorphic object instance', 'vptr once per class; vtable inside each object', 'Neither exists at runtime'], correctIndex: 1, explanation: 'One `vtable` exists per class, while each object embeds one hidden `__vptr` pointing to its class’s `vtable`.' }],
    practicePrompts: [{ id: 'pp-vf-1', question: 'Can a `virtual` function also have `default` arguments? What trap happens?', hint: 'Virtual dispatch is dynamic, default arguments are substituted STATICALLY!', solution: 'Default args bind to the static pointer type `Base*` while the method body runs Derived—avoid changing default args in overrides!' }],
    revisionNotes: ['Per-object `__vptr` -> per-class `vtable`; only non-static methods can be `virtual`.'],
  }),

  makeOopTopic({
    id: 'oop-dynamic-constructors',
    moduleNumber: 8,
    title: 'Dynamic Constructors',
    shortTitle: 'Dynamic Constructors',
    difficulty: 'Intermediate',
    estimatedMinutes: 18,
    subtopics: ['Constructor Using new', 'Runtime Buffer Sizing', 'Paired Destructor'],
    learningObjectives: [
      'Allocate dynamic heap memory directly inside constructors ("dynamic constructors") sized from runtime parameters.',
    ],
    whatIsIt:
      'A dynamic constructor allocates memory on the heap (`new` / `new[]`) during object construction so the object’s internal buffer size is decided dynamically at runtime.',
    definition:
      'A constructor calling `ptr = new T[n]` dynamically assigns heap resources per object instance rather than fixing array sizes at compile time.',
    whyNeedIt:
      'Essential for runtime-sized strings, matrices, and dynamic tables created from user input dimensions.',
    detailedExplanation: ['Always pair a dynamic constructor with a custom destructor (`~Class() { delete[] ptr; }`) AND copy constructor (Rule of Three)!'],
    syntax: `class DynArr {
    int* data; int n;
public:
    DynArr(int sz) : n(sz), data(new int[sz]()) {}
    ~DynArr() { delete[] data; }
};`,
    workingPrinciple: ['Constructor acquires runtime-sized heap block -> destructor releases it cleanly.'],
    realWorldAnalogy: 'Booking a banquet hall dynamically sized (`n` seats) based on runtime RSVP guest count rather than building a fixed 10-seat room.',
    diagramNote: 'Constructor allocates runtime Heap buffer via new[]; Destructor frees via delete[].',
    algorithmSteps: ['Construct DynArray(4).', 'Fill slots 10..40.', 'Print elements; auto-free at return.'],
    cppCode: `#include <iostream>
using namespace std;

class DynVec {
    int* arr;
    int len;
public:
    DynVec(int n, int start) : len(n) {
        arr = new int[len];
        for (int i = 0; i < len; i++) arr[i] = start + i * 10;
    }
    void show() const {
        for (int i = 0; i < len; i++) cout << arr[i] << " ";
        cout << endl;
    }
    ~DynVec() { delete[] arr; }
};

int main() {
    DynVec v(4, 10);
    v.show();
    return 0;
}`,
    cppInputOutput: { input: 'DynVec(4, 10)', output: '10 20 30 40' },
    codeExplanations: [{ statement: 'arr = new int[len];', detail: 'Dynamic constructor sizes array on heap at runtime.' }],
    dryRun: { sampleInput: 'n=4, start=10', steps: [{ step: '1', variables: 'arr=[10,20,30,40]', state: 'Heap Sized', note: 'Allocated dynamically and populated' }], finalOutput: '10 20 30 40' },
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)', explanation: 'Allocates and initializes n elements.' },
    spaceComplexity: { auxiliary: 'O(n)', explanation: 'Dynamic heap block of n ints.' },
    commonMistakes: ['Writing a dynamic constructor (`new[]`) without adding a destructor (`delete[]`) or deep copy constructor.'],
    interviewQuestions: [{ question: 'What is the difference between a dynamic constructor and allocating an object with `new ClassName()`?', answer: 'A dynamic constructor allocates *internal member memory* via `new` during construction, whereas `new ClassName()` allocates the object itself on the heap.' }],
    mcq: [{ id: 'mcq-dync-1', question: 'What MUST accompany a class whose constructor allocates `arr = new int[n];`?', options: ['A friend class', 'A matching destructor (`delete[] arr`) and copy handling', 'Static members', 'Protected enum'], correctIndex: 1, explanation: 'Without `delete[]` in `~Class()`, heap memory leaks when objects die.' }],
    practicePrompts: [{ id: 'pp-dync-1', question: 'Why does `vector<int> data;` inside a class replace raw dynamic constructors cleanly?', hint: 'Vector manages heap sizing, copying, and destruction automatically.', solution: 'Following the Rule of Zero eliminates manual `new[]`/`delete[]` bugs.' }],
    revisionNotes: ['Dynamic ctor allocates heap buffers inside constructor; always pair with `~Class()` + deep copy!'],
  }),

  makeOopTopic({
    id: 'oop-abstract-concrete-classes',
    moduleNumber: 8,
    title: 'Abstract Classes and Concrete Classes',
    shortTitle: 'Abstract vs Concrete Classes',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['Pure Virtual = 0 Contract', 'Cannot Instantiate Abstract', 'Concrete Override Implementation'],
    learningObjectives: [
      'Contrast Abstract Classes (containing >= 1 pure virtual function `= 0`) from Concrete Classes (implementing all inherited methods).',
    ],
    whatIsIt:
      'An Abstract Class defines an incomplete interface contract containing at least one pure virtual function (`= 0`) and cannot be instantiated directly, whereas a Concrete Class implements every inherited pure virtual function and can be instantiated.',
    definition:
      'Any class declaring or failing to override a `virtual R fn() = 0;` is abstract (`Payment p;` fails to compile!); subclasses overriding all `= 0` methods are concrete.',
    whyNeedIt:
      'Enforces architectural contracts: you can accept `Payment*` in checkout logic while forcing every concrete gateway (`Card`, `UPI`) to implement `pay()`!',
    detailedExplanation: [
      'Notice you CANNOT create `Payment p;`, yet you CAN create `Payment* ptr;` or `Payment& ref` pointing to concrete subclasses!',
      'An abstract class MAY also contain regular data members, constructors, and implemented helper methods.',
    ],
    syntax: `class Payment { // Abstract Class
public:
    virtual void pay(int amt) = 0;
    virtual ~Payment() = default;
};
class Upi : public Payment { // Concrete Class
public:
    void pay(int amt) override { cout << "UPI Paid " << amt; }
};`,
    workingPrinciple: ['Compiler forbids instantiating any type whose vtable still has unresolved `= 0` pure virtual slots.'],
    realWorldAnalogy: 'A standardized Wall Outlet specification (Abstract—cannot power anything by itself) vs an actual Charger Plug implementing those pins (Concrete).',
    diagramNote: 'Abstract Interface (Payment = 0) implemented by Concrete Upi & Card classes.',
    algorithmSteps: ['Define abstract `Device` with `virtual void start() = 0;`.', 'Implement `Laptop : public Device`.', 'Invoke via `Device*`.'],
    cppCode: `#include <iostream>
using namespace std;

class Payment {
public:
    virtual void pay(int amt) = 0;
    virtual ~Payment() = default;
};

class Upi : public Payment {
public:
    void pay(int amt) override { cout << "Paid Rs." << amt << " via UPI" << endl; }
};

int main() {
    Payment* p = new Upi();
    p->pay(500);
    delete p;
    return 0;
}`,
    cppInputOutput: { input: 'Payment* p = new Upi(); p->pay(500)', output: 'Paid Rs.500 via UPI' },
    codeExplanations: [{ statement: 'virtual void pay(int amt) = 0;', detail: 'Makes Payment abstract so callers must pick a concrete implementation like Upi.' }],
    dryRun: { sampleInput: 'Upi(500)', steps: [{ step: '1', variables: 'concrete=Upi', state: 'Polymorphic Interface', note: 'Dispatches Upi::pay(500)' }], finalOutput: 'Paid Rs.500 via UPI' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Standard vtable call.' },
    spaceComplexity: { auxiliary: '1 vptr per concrete obj', explanation: 'Abstract class is only a base subobject.' },
    commonMistakes: ['Forgetting to implement ONE inherited pure virtual function inside Derived—leaving Derived accidentally abstract too!'],
    interviewQuestions: [{ question: 'Can an Abstract Class have a constructor?', answer: 'Yes! Derived concrete classes invoke Base’s constructor to initialize Base fields even though Base cannot be instantiated standalone.' }],
    mcq: [{ id: 'mcq-acc-cls-1', question: 'What causes a class to become an Abstract Class in C++?', options: ['Using the `abstract` keyword', 'Having at least one pure virtual function (`= 0`)', 'Making all fields private', 'Having a static method'], correctIndex: 1, explanation: 'C++ has no `abstract` keyword—at least one unimplemented `= 0` pure virtual function makes a class abstract.' }],
    practicePrompts: [{ id: 'pp-acc-cls-1', question: 'Add a concrete `CardPayment : public Payment` subclass and call both via `Payment* arr[2]`.', hint: 'Override `pay(int amt)` in `CardPayment`.', solution: 'Loop `for (Payment* g : arr) g->pay(100);`.' }],
    revisionNotes: ['>=1 `= 0` pure virtual = Abstract (cannot instantiate directly, can use pointers/refs).'],
  }),

  makeOopTopic({
    id: 'oop-self-referential-class',
    moduleNumber: 8,
    title: 'Introduction to Self-Referential Class',
    shortTitle: 'Self-Referential Class',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    visualizerKind: 'linked-list',
    subtopics: ['Node* next Member', 'Incomplete Type Pointer Rule', 'Linked Chains & Trees'],
    learningObjectives: [
      'Explain why a class can contain a pointer/reference to itself (`Node* next;`) while embedding itself by value (`Node next;`) is illegal.',
    ],
    whatIsIt:
      'A self-referential class is a class (or struct) containing at least one pointer (or reference) member that points to another object of the exact same class type.',
    definition:
      '`class Node { public: int data; Node* next; };` defines dynamically linked node objects capable of chaining arbitrarily long lists, trees, and graphs.',
    whyNeedIt:
      'Every dynamic pointer data structure—Linked Lists, Binary Trees, Tries, and Graph Nodes—is built from self-referential classes!',
    detailedExplanation: [
      'Why is `Node next;` (by value) illegal inside `class Node`, while `Node* next;` (pointer) compiles cleanly? Because `Node next;` would create infinite recursive size (`sizeof(Node) = 4 + sizeof(Node) = infinity`), whereas every pointer `Node*` has known fixed size (8 bytes)!',
    ],
    syntax: `class Node {
public:
    int val;
    Node* next = nullptr;
    Node(int v) : val(v) {}
};`,
    workingPrinciple: ['Fixed-size pointer field links independent heap `Node` instances into flexible runtime graphs/chains.'],
    realWorldAnalogy: 'Train cars connected by couplers (`Node* next`)—each car doesn’t swallow the next car inside itself (`Node next`), it merely links to it!',
    diagramNote: 'Linked Node objects [10 | next*] -> [20 | next*] -> [30 | NULL].',
    algorithmSteps: ['Construct heap Node(15), Node(28), Node(42).', 'Link `n1->next = n2; n2->next = n3`.', 'Traverse printing values.'],
    cppCode: `#include <iostream>
using namespace std;

class Node {
public:
    int data;
    Node* next;
    Node(int v) : data(v), next(nullptr) {}
};

int main() {
    Node* head = new Node(15);
    head->next = new Node(28);
    head->next->next = new Node(42);
    for (Node* c = head; c; c = c->next) cout << c->data << " -> ";
    cout << "NULL" << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Nodes 15, 28, 42', output: '15 -> 28 -> 42 -> NULL' },
    codeExplanations: [{ statement: 'Node* next;', detail: 'Self-referential pointer (fixed 8 bytes) chaining heap nodes cleanly.' }],
    dryRun: { sampleInput: '15 -> 28 -> 42', steps: [{ step: '1', variables: 'curr=15..42', state: 'Linked Chain', note: 'Follows self-referential next pointers to NULL' }], finalOutput: '15 -> 28 -> 42 -> NULL' },
    timeComplexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)', explanation: 'Linear chain traversal across n nodes.' },
    spaceComplexity: { auxiliary: 'O(n)', explanation: 'One pointer field per node.' },
    commonMistakes: ['Writing `Node next;` by value inside `class Node` (compile error: incomplete type infinite recursion).'],
    interviewQuestions: [{ question: 'Can a self-referential class hold TWO pointers to itself?', answer: 'Yes! Binary Trees (`Node *left, *right;`) and Doubly Linked Lists (`Node *prev, *next;`) do exactly this.' }],
    mcq: [{ id: 'mcq-src-1', question: 'Why does `class Node { int x; Node next; };` fail to compile while `Node* next;` succeeds?', options: ['Syntax typo', 'Embedding by value yields infinite recursive size; pointers have known fixed size', 'Classes cannot contain other classes', 'Missing public'], correctIndex: 1, explanation: 'All pointers occupy fixed size (`sizeof(void*)`) even before the class definition completes.' }],
    practicePrompts: [{ id: 'pp-src-1', question: 'Free all 3 allocated nodes in `main()` without leaking memory.', hint: 'Save `next` before `delete curr;`.', solution: 'while (head) { Node* tmp = head; head = head->next; delete tmp; }' }],
    revisionNotes: ['Self-referential classes MUST use `Self*` or `Self&`, never `Self` by value.'],
  }),

  makeOopTopic({
    id: 'oop-pure-virtual-functions',
    moduleNumber: 8,
    title: 'Pure Virtual Functions',
    shortTitle: 'Pure Virtual Functions (= 0)',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['= 0 Specifier', 'Interface Contracts', 'Pure Virtual Destructor Subtlety'],
    learningObjectives: [
      'Declare pure virtual functions (`= 0`) to mandate concrete overrides in every instantiable subclass.',
    ],
    whatIsIt:
      'A pure virtual function is a virtual function assigned `= 0` in a Base class declaration that forces every concrete Derived class to provide its own implementation.',
    definition:
      '`virtual ReturnType method(Params) = 0;` marks a vtable slot purely abstract (nullptr/trap in Base), forcing subclasses to override it.',
    whyNeedIt:
      'What does `Shape::draw()` mean for a generic unknown "Shape"? Nothing! Making it `= 0` prevents anyone from creating meaningless raw `Shape` objects.',
    detailedExplanation: [
      'Surprising C++ Fact: A pure virtual function CAN still have a definition outside the class (`void Shape::draw() { ... }`) invoked explicitly via `Shape::draw()`. And a pure virtual destructor (`virtual ~Base() = 0;`) MUST have a body (`Base::~Base() {}`) because Derived destructors always call `~Base()`!',
    ],
    syntax: `class Drawable {
public:
    virtual void draw() const = 0; // Pure virtual
    virtual ~Drawable() = default;
};`,
    workingPrinciple: ['Derived overrides fill the `= 0` vtable entry, making the Derived class concrete.'],
    realWorldAnalogy: 'A standardized USB-C pinout blueprint specifying what signals MUST exist without implementing any phone inside the blueprint itself.',
    diagramNote: 'Pure virtual (= 0) marks Base abstract -> Concrete subclass supplies vtable slot.',
    algorithmSteps: ['Declare `virtual int compute() = 0;` in Base Rule.', 'Implement concrete `DoubleRule`.', 'Call `compute()` via `Rule*`.'],
    cppCode: `#include <iostream>
using namespace std;

class TaxRule {
public:
    virtual double calc(double amt) const = 0;
    virtual ~TaxRule() = default;
};

class StandardTax : public TaxRule {
public:
    double calc(double amt) const override { return amt * 0.18; }
};

int main() {
    TaxRule* rule = new StandardTax();
    cout << "Tax = " << rule->calc(1000) << endl;
    delete rule;
    return 0;
}`,
    cppInputOutput: { input: 'StandardTax(1000)', output: 'Tax = 180' },
    codeExplanations: [{ statement: 'virtual double calc(double amt) const = 0;', detail: 'Forces every concrete TaxRule subclass to implement tax calculation.' }],
    dryRun: { sampleInput: 'amt=1000', steps: [{ step: '1', variables: 'tax=180', state: 'Overridden', note: 'StandardTax computes 180 cleanly' }], finalOutput: 'Tax = 180' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Single vtable dispatch.' },
    spaceComplexity: { auxiliary: '1 vptr per concrete obj', explanation: 'Zero Base standalone instantiation.' },
    commonMistakes: ['Writing `virtual ~Base() = 0;` WITHOUT providing `Base::~Base() {}` body -> linker error!'],
    interviewQuestions: [{ question: 'If you write a pure virtual destructor `virtual ~Foo() = 0;`, what MUST you still define?', answer: 'An empty body `Foo::~Foo() {}`, because derived destructors always invoke `~Foo()` cleanly during teardown!' }],
    mcq: [{ id: 'mcq-pvf-1', question: 'If class `Child : public Base` fails to override ONE inherited pure virtual function from `Base`, what is `Child`?', options: ['Concrete class', 'Still an Abstract Class (cannot be instantiated)', 'Compile error on class definition itself', 'Static class'], correctIndex: 1, explanation: '`Child` inherits the unimplemented `= 0` slot and remains Abstract until another subclass implements it.' }],
    practicePrompts: [{ id: 'pp-pvf-1', question: 'Implement a `ZeroTax : public TaxRule` returning `0.0` for tax-exempt goods.', hint: 'Override `calc(double amt) const override`.', solution: 'double calc(double) const override { return 0.0; }' }],
    revisionNotes: ['`= 0` makes method pure virtual & class abstract; pure virtual dtors still require `{}` definition!'],
  }),

  makeOopTopic({
    id: 'oop-early-late-binding',
    moduleNumber: 8,
    title: 'Early Binding and Late Binding',
    shortTitle: 'Early vs Late Binding',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['Static Binding (Compile Time)', 'Dynamic Binding (Runtime)', 'Performance vs Flexibility'],
    learningObjectives: [
      'Distinguish Early (Static) Binding from Late (Dynamic) Binding across syntax, speed, and flexibility.',
    ],
    whatIsIt:
      'Binding links a function call to the exact block of machine code to execute: Early Binding resolves this at compile time, while Late Binding resolves it at runtime via `vtable`.',
    definition:
      'Normal functions, overloaded functions, and non-virtual methods use Early Binding (`static` type pointer determines target); `virtual` methods via `Base*`/`Base&` use Late Binding (`dynamic` object type determines target).',
    whyNeedIt:
      'Explains why omitting `virtual` makes `Base* ptr = new Derived(); ptr->fn();` unexpectedly call `Base::fn()` (Early Binding trap)!',
    detailedExplanation: [
      'Early Binding: Faster (zero pointer indirection, can inline!), determined from static declared type (`Base*`).',
      'Late Binding: Flexible/extensible (calls real runtime object type via `__vptr -> vtable`), adds 1 memory lookup.',
    ],
    syntax: `class Base {
public:
    void early() { cout << "BaseEarly "; }
    virtual void late() { cout << "BaseLate"; }
};`,
    workingPrinciple: ['Non-virtual compiles to fixed address call; virtual compiles to indirect `(*__vptr[i])()` call.'],
    realWorldAnalogy: 'Early binding is taking a pre-booked direct train; Late binding is checking the live departure board upon arrival at the station.',
    diagramNote: 'Contrast Early direct static jump vs Late __vptr -> Derived::vtable dynamic lookup.',
    algorithmSteps: ['Call non-virtual `early()` via `Base*` -> runs Base.', 'Call virtual `late()` via `Base*` -> runs Derived.'],
    cppCode: `#include <iostream>
using namespace std;

class Base {
public:
    void earlyFn() { cout << "Early(Base) "; }
    virtual void lateFn() { cout << "Late(Base)"; }
    virtual ~Base() = default;
};

class Derived : public Base {
public:
    void earlyFn() { cout << "Early(Derived) "; }
    void lateFn() override { cout << "Late(Derived)"; }
};

int main() {
    Base* p = new Derived();
    p->earlyFn(); // Resolves by pointer type Base* -> Base!
    p->lateFn();  // Resolves by runtime object Derived -> Derived!
    cout << endl;
    delete p;
    return 0;
}`,
    cppInputOutput: { input: 'Base* p = new Derived()', output: 'Early(Base) Late(Derived)' },
    codeExplanations: [{ statement: 'p->earlyFn(); p->lateFn();', detail: 'Same pointer `p` uses compile-time Base* for earlyFn vs runtime Derived for lateFn.' }],
    dryRun: {
      sampleInput: 'Base* p = new Derived()',
      steps: [
        { step: '1', variables: 'call=Base::earlyFn', state: 'Early Binding', note: 'Static pointer type Base* used' },
        { step: '2', variables: 'call=Derived::lateFn', state: 'Late Binding', note: 'Runtime __vptr resolves Derived::lateFn' },
      ],
      finalOutput: 'Early(Base) Late(Derived)',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Early = direct jump; Late = 1 extra vtable load.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Late binding uses existing `__vptr`.' },
    commonMistakes: ['Overriding a non-virtual function (`earlyFn`) expecting polymorphic calls via `Base*`.'],
    interviewQuestions: [{ question: 'Why doesn’t C++ make ALL functions `virtual` by default like Java?', answer: 'Zero-overhead principle: you shouldn’t pay 8 bytes of `__vptr` and indirect call penalties on classes like `Point{x,y}` that don’t need runtime polymorphism!' }],
    mcq: [{ id: 'mcq-elb-1', question: 'In `Base* p = new Derived(); p->nonVirtualMethod();`, which implementation runs?', options: ['Derived::nonVirtualMethod', 'Base::nonVirtualMethod (Early Binding)', 'Ambiguity error', 'Runtime crash'], correctIndex: 1, explanation: 'Non-virtual methods bind statically based on the pointer’s declared type (`Base*`).' }],
    practicePrompts: [{ id: 'pp-elb-1', question: 'Add `final` on `Derived::lateFn() override final` — what does `final` enable?', hint: 'Optimizer knows no child can override it further!', solution: 'Prevents subclasses from overriding and allows compiler devirtualization!' }],
    revisionNotes: ['Non-virtual = Early (Static); `virtual` via `Base*`/`Base&` = Late (Dynamic).'],
  }),

  makeOopTopic({
    id: 'oop-memory-leak',
    moduleNumber: 8,
    title: 'Memory Leak',
    shortTitle: 'Memory Leaks & Prevention',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['Lost Heap Pointer', 'Loop Leaks', 'RAII & unique_ptr Fix'],
    learningObjectives: [
      'Identify how overwriting or dropping pointers without `delete` leaks heap memory permanently until process exit.',
      'Prevent leaks reliably using RAII destructors and smart pointers.',
    ],
    whatIsIt:
      'A memory leak occurs when heap memory allocated via `new` becomes unreachable (its pointer goes out of scope or is overwritten) without ever being freed with `delete`.',
    definition:
      'Leaked blocks remain reserved in the process heap until the program terminates, eventually exhausting RAM in long-running servers or loops.',
    whyNeedIt:
      'Even tiny leaks inside server handlers or animations cause progressive slowdowns and Out-of-Memory (`OOM`) crashes.',
    detailedExplanation: [
      'Common causes: (1) Early `return` before `delete p;`, (2) Overwriting `p = new int(2);` without freeing old `p`, (3) Missing `virtual ~Base()`, (4) Thrown exception skipping `delete`.',
      'Cleanest Fix: Wrap heap resources inside RAII classes (`std::unique_ptr<int>`, `std::vector<int>`) whose stack destructor frees memory on every possible exit path!',
    ],
    syntax: `// Leak hazard:  int* p = new int(5); return; // Lost!
// Safe RAII:    unique_ptr<int> p = make_unique<int>(5);`,
    workingPrinciple: ['RAII binds heap ownership to stack scope lifetime so memory always returns cleanly.'],
    realWorldAnalogy: 'Checking out hotel keys and throwing them away—rooms stay marked "Occupied" forever until the hotel reboots.',
    diagramNote: 'Heap block becomes orphaned on overwrite vs freed cleanly via delete / RAII.',
    algorithmSteps: ['Allocate heap block cleanly.', 'Free before reassignment or scope exit.', 'Confirm zero leaked bytes.'],
    cppCode: `#include <iostream>
using namespace std;

void safeWork() {
    int* buf = new int(42);
    cout << "Used " << *buf;
    delete buf; // Freed before returning!
    buf = nullptr;
    cout << " -> Freed cleanly!" << endl;
}

int main() {
    safeWork();
    return 0;
}`,
    cppInputOutput: { input: 'safeWork()', output: 'Used 42 -> Freed cleanly!' },
    codeExplanations: [{ statement: 'delete buf; buf = nullptr;', detail: 'Returns heap allocation on return path so zero bytes leak.' }],
    dryRun: { sampleInput: 'safeWork()', steps: [{ step: '1', variables: '*buf=42', state: 'Live Heap', note: 'Allocated' }, { step: '2', variables: 'buf=nullptr', state: 'Freed', note: 'No leaked blocks remain' }], finalOutput: 'Used 42 -> Freed cleanly!' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Constant cleanup cost.' },
    spaceComplexity: { auxiliary: '0 bytes leaked', explanation: 'Heap footprint returns to baseline.' },
    commonMistakes: ['Writing `p = new int(2);` while `p` still points to an unfreed `new int(1);`.'],
    interviewQuestions: [{ question: 'Why is `std::unique_ptr` better than manual `delete` before `return`?', answer: 'If an exception is thrown or a new `return` branch is added later, manual `delete` gets skipped—`unique_ptr` still cleans up!' }],
    mcq: [{ id: 'mcq-ml-1', question: 'Which scenario directly creates a Memory Leak?', options: ['Calling `delete p; p = nullptr;`', 'Overwriting `p = new int(20);` before freeing `new int(10)`', 'Allocating local array `int a[5];`', 'Returning a `std::vector`'], correctIndex: 1, explanation: 'Overwriting `p` loses the only pointer to the first `new int(10)` block forever.' }],
    practicePrompts: [{ id: 'pp-ml-1', question: 'Rewrite `safeWork()` using `<memory>` `std::unique_ptr<int>`.', hint: 'Replace `int* buf = new int(42)` + `delete` with `auto buf = make_unique<int>(42);`.', solution: 'Zero manual `delete` needed cleanly!' }],
    revisionNotes: ['Never overwrite or drop owning heap pointers without freeing; automate ownership with RAII / smart pointers.'],
  }),

  makeOopTopic({
    id: 'oop-allocation-failures',
    moduleNumber: 8,
    title: 'Allocation Failures',
    shortTitle: 'Allocation Failures (bad_alloc)',
    difficulty: 'Intermediate',
    estimatedMinutes: 18,
    subtopics: ['std::bad_alloc Exception', 'new(nothrow)', 'Graceful Recovery'],
    learningObjectives: [
      'Handle out-of-memory conditions cleanly with either `catch (const bad_alloc&)` or `new(nothrow)`.',
    ],
    whatIsIt:
      'An allocation failure happens when the OS/heap allocator cannot satisfy a `new` memory request due to exhausted address space or RAM limits.',
    definition:
      'Standard `new` throws `std::bad_alloc` upon failure; `new (std::nothrow) T` suppresses the exception and returns `nullptr` cleanly instead.',
    whyNeedIt:
      'Robust server/systems code validates allocation failures cleanly instead of dereferencing null pointers or crashing silently.',
    detailedExplanation: [
      'Style 1 (Default throwing `new`): Wrap giant allocations inside `try { ... } catch (const bad_alloc& e) { ... }`.',
      'Style 2 (`nothrow`): `int* p = new (nothrow) int[size]; if (!p) { /* fallback */ }`.',
    ],
    syntax: `try {
    int* p = new int[hugeCount];
} catch (const bad_alloc& e) {
    cout << "Allocation failed: " << e.what();
}`,
    workingPrinciple: ['Allocator signals failure via `bad_alloc` exception (or `nullptr` under `nothrow`).'],
    realWorldAnalogy: 'Booking 10 million hotel rooms—default `new` raises a clear rejection alert (`bad_alloc`), while `nothrow` calmly hands back an empty `"null"` slip you check before checking guests in.',
    diagramNote: 'Heap allocator check -> throws bad_alloc (or returns nullptr in nothrow) cleanly.',
    algorithmSteps: ['Demonstrate safe guarded allocation request.', 'Inspect exception/null check fallback safely.'],
    cppCode: `#include <iostream>
#include <new>
using namespace std;

int main() {
    bool requestTooLarge = true;
    try {
        if (requestTooLarge) throw bad_alloc();
        int* p = new int(5);
        delete p;
    } catch (const bad_alloc& e) {
        cout << "Handled bad_alloc cleanly!" << endl;
    }
    return 0;
}`,
    cppInputOutput: { input: 'Simulated giant allocation failure', output: 'Handled bad_alloc cleanly!' },
    codeExplanations: [{ statement: 'catch (const bad_alloc& e)', detail: 'Catches allocation failure cleanly so app recovers gracefully.' }],
    dryRun: { sampleInput: 'bad_alloc test', steps: [{ step: '1', variables: 'caught=bad_alloc', state: 'Recovered', note: 'Graceful handler ran instead of crash' }], finalOutput: 'Handled bad_alloc cleanly!' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Constant exception handling.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Avoids allocating huge invalid block.' },
    commonMistakes: ['Writing `int* p = new int[N]; if (!p)` expecting standard `new` to return `nullptr` (standard `new` THROWS instead of returning `nullptr` unless `nothrow` is used!).'],
    interviewQuestions: [{ question: 'What does standard `new` return on memory exhaustion?', answer: 'Nothing—it throws `std::bad_alloc`! Only `new(std::nothrow)` returns `nullptr`.' }],
    mcq: [{ id: 'mcq-af-1', question: 'What happens by default in standard C++ if `new double[huge]` fails to allocate memory?', options: ['Returns `nullptr`', 'Throws `std::bad_alloc`', 'Allocates 0 bytes quietly', 'Returns negative int'], correctIndex: 1, explanation: 'Throwing `std::bad_alloc` is standard C++ behavior unless `std::nothrow` is specified.' }],
    practicePrompts: [{ id: 'pp-af-1', question: 'When should embedded firmware prefer `new (nothrow)`?', hint: 'Embedded targets often disable C++ exceptions with `-fno-exceptions`.', solution: '`new (nothrow)` returns `nullptr` safely without requiring exception tables.' }],
    revisionNotes: ['Standard `new` throws `std::bad_alloc`; `new (std::nothrow)` returns `nullptr`.'],
  }),
];
