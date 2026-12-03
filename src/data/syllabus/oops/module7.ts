import { TopicDefinition } from '../../../types/syllabus';
import { makeOopTopic } from './factory';

export const OOPS_MODULE7_TOPICS: TopicDefinition[] = [
  makeOopTopic({
    id: 'oop-inheritance-basics',
    moduleNumber: 7,
    title: 'Inheritance Basics',
    shortTitle: 'Inheritance Basics',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['is-a Relationship', 'Code Reuse', 'Syntax : access Base'],
    learningObjectives: [
      'Understand how inheritance models an "is-a" hierarchy cleanly.',
      'List what a derived class inherits vs what is NOT inherited (constructors, destructors, friends).',
    ],
    whatIsIt:
      'Inheritance allows a new class (Derived) to acquire attributes and behaviors from an existing class (Base) and extend or specialize them without rewriting code.',
    definition:
      '`class Derived : public Base { ... };` establishes an "is-a" subtype relationship where Derived reuses Base’s non-private interface.',
    whyNeedIt:
      'Eliminates copy-pasting shared fields (`name`, `id`, `login()`) across `Student`, `Faculty`, and `Admin` classes.',
    detailedExplanation: [
      'Private members of Base exist inside Derived’s memory layout, though Derived methods cannot access them by name without protected/public accessors.',
      'Constructors, destructors, assignment operators, and `friend` grants are NOT inherited automatically.',
    ],
    syntax: `class Base { public: void greet() { cout << "Base"; } };
class Derived : public Base { public: void work() { cout << "Derived"; } };`,
    workingPrinciple: ['Derived objects embed a Base subobject at the beginning of their layout cleanly.'],
    realWorldAnalogy: 'A Smartphone inherits calling & SMS from a Phone while adding camera and apps on top.',
    diagramNote: 'Derived --inherits--> Base (reusing base properties + methods cleanly).',
    algorithmSteps: ['Define Base Person.', 'Derive Student : public Person.', 'Call inherited method on Student.'],
    cppCode: `#include <iostream>
#include <string>
using namespace std;

class Person {
public:
    string name = "Asha";
    void introduce() { cout << "Person: " << name << endl; }
};

class Student : public Person {
public:
    int roll = 12;
    void study() { cout << name << " Roll=" << roll << endl; }
};

int main() {
    Student s;
    s.introduce();
    s.study();
    return 0;
}`,
    cppInputOutput: { input: 'Student s', output: 'Person: Asha | Asha Roll=12' },
    codeExplanations: [{ statement: 'class Student : public Person', detail: 'Inherits `name` and `introduce()` publicly.' }],
    dryRun: { sampleInput: 'Student s', steps: [{ step: '1', variables: 'name=Asha, roll=12', state: 'Inherited', note: 'Student calls both Person and Student methods' }], finalOutput: 'Person: Asha | Asha Roll=12' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Inherited field/method lookup compiles cleanly.' },
    spaceComplexity: { auxiliary: 'sizeof(Base)+sizeof(Derived)', explanation: 'Embeds Base subobject inside Derived.' },
    commonMistakes: ['Overusing inheritance when Composition ("has-a") fits better.'],
    interviewQuestions: [{ question: 'Are Base private members inherited into Derived objects in memory?', answer: 'Yes! They occupy memory inside Derived’s Base subobject, though Derived code cannot reference them directly without protected/public accessors.' }],
    mcq: [{ id: 'mcq-inh-1', question: 'Which of the following is NOT inherited by a derived class in C++?', options: ['Public methods', 'Protected data fields', 'Base constructors & friend status', 'Static members'], correctIndex: 2, explanation: 'Constructors, destructors, and `friend` status are never inherited automatically.' }],
    practicePrompts: [{ id: 'pp-inh-1', question: 'Explain why "A Car IS-A Vehicle" suits inheritance whereas "A Car HAS-A Engine" does not.', hint: 'Is-a vs has-a.', solution: 'Engine cannot substitute for a Car everywhere; composition fits has-a.' }],
    revisionNotes: ['Models `is-a`; Base private fields exist in memory but remain inaccessible by name; ctors/friends not inherited.'],
  }),

  makeOopTopic({
    id: 'oop-derived-base-class',
    moduleNumber: 7,
    title: 'Derived Class and Base Class',
    shortTitle: 'Base & Derived Relationship',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['Base Superclass', 'Derived Subclass', 'Protected Access', 'Object Slicing Hazard'],
    learningObjectives: [
      'Distinguish the roles of Base (general) and Derived (specialized) classes cleanly.',
      'Understand object slicing when assigning a Derived value into a Base value variable.',
    ],
    whatIsIt:
      'In an inheritance pair, the Base class provides common state and contracts while the Derived class extends them with specialized fields and methods.',
    definition:
      'Base sits at the top of the hierarchy (`protected`/`public` interface); Derived inherits Base and avoids copying by pointer/reference (`Base&`) rather than by value to prevent Object Slicing.',
    whyNeedIt:
      'Understanding Base/Derived conversion rules (`Base* ptr = &derived;`) prevents object slicing bugs in C++.',
    detailedExplanation: [
      'Upcasting (`Base* bp = &derivedObj;` or `Base& br = derivedObj;`) is always safe without casts.',
      'Object Slicing: `Base b = derivedObj;` copies ONLY the Base portion by value, slicing off all Derived-specific fields!',
    ],
    syntax: `class Base { protected: int id = 1; };
class Derived : public Base { public: int getId() { return id; } };`,
    workingPrinciple: ['Base subobject shares identical leading memory offsets, allowing safe `Base*` / `Base&` binding.'],
    realWorldAnalogy: 'A general Employee badge (`Base`) vs an Engineering Manager badge (`Derived`) carrying extra server-room access (`slicing` removes the extra privileges).',
    diagramNote: 'Base (General) <- Derived (Specialized); avoid value slicing by passing Base&.',
    algorithmSteps: ['Define Base Account with protected id.', 'Access protected id inside Derived Savings.'],
    cppCode: `#include <iostream>
using namespace std;

class Account {
protected:
    int acctNo = 5001;
};

class Savings : public Account {
public:
    double rate = 4.5;
    void details() { cout << "Acct#" << acctNo << " @ " << rate << "%" << endl; }
};

int main() {
    Savings s;
    s.details();
    return 0;
}`,
    cppInputOutput: { input: 'Savings s', output: 'Acct#5001 @ 4.5%' },
    codeExplanations: [{ statement: 'protected: int acctNo = 5001;', detail: 'Accessible inside Savings, hidden from external main().' }],
    dryRun: { sampleInput: 'Savings s', steps: [{ step: '1', variables: 'acctNo=5001, rate=4.5', state: 'Extended', note: 'Savings accesses protected acctNo cleanly' }], finalOutput: 'Acct#5001 @ 4.5%' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Direct field offset.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Base subobject + Derived fields.' },
    commonMistakes: ['Writing `void process(Base b)` instead of `void process(const Base& b)`, slicing off Derived members/vptr!'],
    interviewQuestions: [{ question: 'What is Object Slicing in C++?', answer: 'Assigning a Derived object to a Base variable by value discards Derived-only fields and overrides, slicing the object down to Base.' }],
    mcq: [{ id: 'mcq-dbc-1', question: 'How do you pass a Derived object to a function accepting Base without Object Slicing?', options: ['Pass by value `Base b`', 'Pass by reference `Base& b` or pointer `Base* b`', 'Make Base private', 'Cast to void*'], correctIndex: 1, explanation: 'References and pointers preserve full Derived identity and vptr.' }],
    practicePrompts: [{ id: 'pp-dbc-1', question: 'Why is `protected` access useful specifically between Base and Derived classes?', hint: 'Private blocks Derived; Public exposes to everyone.', solution: 'Protected opens fields to subclasses while keeping external callers locked out.' }],
    revisionNotes: ['Always pass polymorphic/derived objects by `Base&` or `Base*` to avoid Object Slicing.'],
  }),

  makeOopTopic({
    id: 'oop-single-inheritance',
    moduleNumber: 7,
    title: 'Simple Inheritance',
    shortTitle: 'Simple Inheritance',
    difficulty: 'Beginner',
    estimatedMinutes: 16,
    subtopics: ['One Base -> One Derived', 'Constructor Delegation', 'Member Reuse'],
    learningObjectives: ['Implement clean single inheritance with Base constructor delegation `: Base(args)`.'],
    whatIsIt: 'Simple (single) inheritance involves one Derived class inheriting directly from one single Base class.',
    definition: '`class B : public A { ... };` forms a clean 2-node inheritance edge without multi-parent ambiguity.',
    whyNeedIt: 'The cleanest, easiest-to-reason-about inheritance topology in OOP.',
    detailedExplanation: ['Use `Derived(int x, int y) : Base(x), field(y) {}` to initialize the Base subobject cleanly.'],
    syntax: `class Dog : public Animal { public: Dog(string n) : Animal(n) {} };`,
    workingPrinciple: ['Single Base constructor initializes inherited fields before Derived adds its own.'],
    realWorldAnalogy: 'Parent Template -> One Specialized Child Form (Vehicle -> Bicycle).',
    diagramNote: 'Vehicle -> Car single vertical inheritance arrow.',
    algorithmSteps: ['Construct Vehicle(4).', 'Delegate from Car(4, "EV").'],
    cppCode: `#include <iostream>
#include <string>
using namespace std;

class Vehicle {
protected:
    int wheels;
public:
    Vehicle(int w) : wheels(w) {}
};

class Car : public Vehicle {
    string fuel;
public:
    Car(int w, string f) : Vehicle(w), fuel(f) {}
    void info() { cout << wheels << "-wheeler (" << fuel << ")" << endl; }
};

int main() {
    Car ev(4, "Electric");
    ev.info();
    return 0;
}`,
    cppInputOutput: { input: 'Car(4, "Electric")', output: '4-wheeler (Electric)' },
    codeExplanations: [{ statement: ': Vehicle(w), fuel(f)', detail: 'Forwards `w` to Base constructor directly.' }],
    dryRun: { sampleInput: '4, Electric', steps: [{ step: '1', variables: 'wheels=4, fuel=Electric', state: 'Constructed', note: 'Base initialized then Derived' }], finalOutput: '4-wheeler (Electric)' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Two inline ctor calls.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Fixed fields.' },
    commonMistakes: ['Assigning Base fields manually inside Derived body instead of delegating `: Base(w)`.'],
    interviewQuestions: [{ question: 'If Base has no default constructor, how MUST Derived construct Base?', answer: 'Explicitly inside Derived’s initializer list: `Derived(...) : Base(args) {}`.' }],
    mcq: [{ id: 'mcq-si-1', question: 'What is Simple (Single) Inheritance?', options: ['One Base class, multiple Derived', 'One Derived class inheriting from one Base class', 'Chain of 3 classes', 'Multiple Bases'], correctIndex: 1, explanation: 'Single inheritance connects 1 Base -> 1 Derived.' }],
    practicePrompts: [{ id: 'pp-si-1', question: 'Extend `Shape(color)` into `Square(color, side)` cleanly.', hint: 'Delegate `color` to `Shape(color)`.', solution: 'Square(string c, int s) : Shape(c), side(s) {}' }],
    revisionNotes: ['Single Base -> Single Derived; delegate Base params via `: Base(args)`.'],
  }),

  makeOopTopic({
    id: 'oop-multilevel-inheritance',
    moduleNumber: 7,
    title: 'Multi-level Inheritance',
    shortTitle: 'Multi-level Inheritance',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['A -> B -> C Chain', 'Cumulative Features', 'Cascaded Ctor'],
    learningObjectives: ['Construct 3+ level inheritance chains (`LivingBeing -> Mammal -> Dog`) cleanly.'],
    whatIsIt: 'Multi-level inheritance forms a vertical chain where a derived class serves as the Base class for another derived class (`GrandParent -> Parent -> Child`).',
    definition: '`class B : public A {}; class C : public B {};` propagates inherited members down the chain.',
    whyNeedIt: 'Captures layered domain refinement naturally (e.g. `Device -> PortableDevice -> Laptop`).',
    detailedExplanation: ['Construction cascades strictly top-down (`A -> B -> C`); destruction unwinds bottom-up (`~C -> ~B -> ~A`). Keep hierarchy depth shallow (<= 3–4 levels) for maintainability.'],
    syntax: `class Grand {};
class Parent : public Grand {};
class Child  : public Parent {};`,
    workingPrinciple: ['Child embeds Parent, which embeds Grand, layering subobjects in order.'],
    realWorldAnalogy: 'Grandfather -> Father -> Son generational lineage.',
    diagramNote: '3-tier vertical chain: Device -> Mobile -> Smartphone.',
    algorithmSteps: ['Define Base Device.', 'Derive Mobile from Device.', 'Derive Smartphone from Mobile.'],
    cppCode: `#include <iostream>
using namespace std;

class Entity { public: int id = 1; };
class User : public Entity { public: int role = 2; };
class Admin : public User {
public:
    void show() { cout << "id=" << id << ", role=" << role << ", root=1" << endl; }
};

int main() {
    Admin a;
    a.show();
    return 0;
}`,
    cppInputOutput: { input: 'Admin a', output: 'id=1, role=2, root=1' },
    codeExplanations: [{ statement: 'Admin : public User : public Entity', detail: 'Inherits members cumulatively across both ancestor levels.' }],
    dryRun: { sampleInput: 'Admin a', steps: [{ step: '1', variables: 'id=1, role=2', state: 'Cascaded', note: 'Admin sees Entity + User fields' }], finalOutput: 'id=1, role=2, root=1' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Fixed compile-time layout offsets.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Layered subobjects.' },
    commonMistakes: ['Building overly deep 7+ level hierarchies that make code fragile ("yo-yo problem").'],
    interviewQuestions: [{ question: 'In `A -> B -> C`, in what order do constructors run when creating `C`?', answer: 'A() -> B() -> C(). Destructors run ~C() -> ~B() -> ~A().' }],
    mcq: [{ id: 'mcq-mli-1', question: 'Which structure represents Multi-level inheritance?', options: ['A -> C and B -> C', 'A -> B -> C', 'A -> B and A -> C', 'No inheritance'], correctIndex: 1, explanation: 'A derives B, and B derives C in a linear chain.' }],
    practicePrompts: [{ id: 'pp-mli-1', question: 'What happens if `B` inherits `A` privately (`class B : private A`)?', hint: 'Think about what `C` can see!', solution: '`A`’s public/protected members become private inside `B`, invisible to `C`.' }],
    revisionNotes: ['Chain `A -> B -> C`; construction top-down, destruction bottom-up.'],
  }),

  makeOopTopic({
    id: 'oop-multiple-inheritance',
    moduleNumber: 7,
    title: 'Multiple Inheritance',
    shortTitle: 'Multiple Inheritance',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['Multiple Bases (B1, B2)', 'Left-to-Right Ctor Order', 'Mixins & Interfaces'],
    learningObjectives: ['Inherit cleanly from two independent Base classes (`class SmartWatch : public Clock, public Tracker`).'],
    whatIsIt: 'Multiple inheritance lets a single Derived class inherit attributes and behaviors from two or more distinct Base classes simultaneously.',
    definition: '`class Derived : public BaseA, public BaseB { ... };` combines BaseA and BaseB subobjects left-to-right.',
    whyNeedIt: 'Ideal for combining orthogonal capabilities ("mixins" or pure interfaces like `Drawable` and `Serializable`).',
    detailedExplanation: [
      'Constructors run strictly left-to-right matching inheritance list order (`BaseA()` then `BaseB()` then `Derived()`).',
      'Watch out for name clashes if both BaseA and BaseB define a method with the same name (`BaseA::show()` solves it!).',
    ],
    syntax: `class AllInOne : public Printer, public Scanner { };`,
    workingPrinciple: ['Embeds BaseA subobject followed by BaseB subobject sequentially inside Derived.'],
    realWorldAnalogy: 'An amphibious vehicle combining Car wheels with Boat hull propulsion.',
    diagramNote: 'Printer & Scanner both converge into AllInOne subclass.',
    algorithmSteps: ['Define AudioPlayer and VideoPlayer.', 'Combine into MediaCenter.', 'Invoke both playAudio() and playVideo().'],
    cppCode: `#include <iostream>
using namespace std;

class Audio { public: void playA() { cout << "Audio "; } };
class Video { public: void playV() { cout << "Video"; } };

class MediaPlayer : public Audio, public Video {
public:
    void playAll() { playA(); playV(); cout << endl; }
};

int main() {
    MediaPlayer mp;
    mp.playAll();
    return 0;
}`,
    cppInputOutput: { input: 'MediaPlayer mp', output: 'Audio Video' },
    codeExplanations: [{ statement: 'class MediaPlayer : public Audio, public Video', detail: 'Inherits capabilities from both Audio and Video.' }],
    dryRun: { sampleInput: 'mp.playAll()', steps: [{ step: '1', variables: 'Audio + Video', state: 'Combined', note: 'Calls both base methods seamlessly' }], finalOutput: 'Audio Video' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Fixed offsets per base subobject.' },
    spaceComplexity: { auxiliary: 'sizeof(Audio)+sizeof(Video)', explanation: 'Contains both subobjects.' },
    commonMistakes: ['Calling an identically named method from both bases without `Base::` qualification.'],
    interviewQuestions: [{ question: 'In `class C : public A, public B`, which constructor runs first: `A` or `B`?', answer: '`A()` runs first, strictly following the left-to-right order in the class header.' }],
    mcq: [{ id: 'mcq-mi-1', question: 'Does C++ support multiple inheritance of classes with implementations?', options: ['No, only Java interfaces', 'Yes, natively in C++', 'Only with templates', 'Only for structs'], correctIndex: 1, explanation: 'C++ supports full multiple inheritance (and solves diamond duplication with `virtual`).' }],
    practicePrompts: [{ id: 'pp-mi-1', question: 'If `Audio` and `Video` share a common grandparent `Device`, what problem arises?', hint: 'Diamond Problem!', solution: 'Use `virtual public Device` on intermediate classes.' }],
    revisionNotes: ['Bases construct strictly left-to-right as listed after `:`; qualify ambiguous names via `Base::`.'],
  }),

  makeOopTopic({
    id: 'oop-hierarchical-inheritance',
    moduleNumber: 7,
    title: 'Hierarchical Inheritance',
    shortTitle: 'Hierarchical Inheritance',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['One Base -> Many Siblings', 'Polymorphic Families', 'Shared Contracts'],
    learningObjectives: ['Share common logic cleanly from one Base across multiple specialized sibling subclasses.'],
    whatIsIt: 'Hierarchical inheritance occurs when multiple distinct Derived classes inherit from the same single Base class (`Shape -> Circle, Rectangle, Triangle`).',
    definition: 'A tree-shaped fan-out from one common parent class to N sibling subclasses.',
    whyNeedIt: 'Centralizes shared properties cleanly while allowing each sibling subclass to add unique geometry or behavior.',
    detailedExplanation: ['Combining Hierarchical Inheritance with `virtual` functions enables storing `vector<Shape*>` containing Circles and Rectangles together!'],
    syntax: `class Account { protected: int bal = 1000; };
class Savings : public Account {};
class Checking : public Account {};`,
    workingPrinciple: ['Each sibling shares Base’s contract while maintaining independent specializations.'],
    realWorldAnalogy: 'One University Student Base -> BTechStudent, MTechStudent, PhDStudent sharing ID cards with distinct degree rules.',
    diagramNote: 'Root Base class fanning out to independent Sibling1 & Sibling2 subclasses.',
    algorithmSteps: ['Define Base Account.', 'Derive Savings and LoanAccount.', 'Print independent rates.'],
    cppCode: `#include <iostream>
using namespace std;

class Shape {
public:
    string color = "Blue";
};

class Circle : public Shape { public: int r = 5; };
class Square : public Shape { public: int s = 4; };

int main() {
    Circle c; Square sq;
    cout << "Circle=" << c.color << "(" << c.r << "), Square=" << sq.color << "(" << sq.s << ")" << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Circle(5), Square(4)', output: 'Circle=Blue(5), Square=Blue(4)' },
    codeExplanations: [{ statement: 'Circle & Square : public Shape', detail: 'Both siblings inherit `color` cleanly from Shape.' }],
    dryRun: { sampleInput: 'Circle & Square', steps: [{ step: '1', variables: 'c.color=Blue, sq.color=Blue', state: 'Tree Fanout', note: 'Shared Base attribute reused cleanly' }], finalOutput: 'Circle=Blue(5), Square=Blue(4)' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Constant offset lookup.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Each sibling stores Base + its own field.' },
    commonMistakes: ['Putting subclass-specific fields (like `radius`) inside the shared Base `Shape` where `Square` doesn’t need it!'],
    interviewQuestions: [{ question: 'How does Hierarchical Inheritance enable heterogeneous collections like `vector<Shape*>`?', answer: 'Because every subclass IS-A `Shape`, a container of `Shape*` can point to mixed `Circle` and `Square` objects seamlessly.' }],
    mcq: [{ id: 'mcq-hi-1', question: '`Employee` serving as parent for `Engineer`, `Designer`, and `Manager` is an example of:', options: ['Multiple inheritance', 'Hierarchical inheritance', 'Multilevel inheritance', 'Hybrid diamond'], correctIndex: 1, explanation: 'One parent fanning out to multiple sibling subclasses is Hierarchical inheritance.' }],
    practicePrompts: [{ id: 'pp-hi-1', question: 'Add a `Triangle : public Shape` subclass with `base` and `height`.', hint: 'Inherit `: public Shape`.', solution: 'class Triangle : public Shape { public: int b = 3, h = 6; };' }],
    revisionNotes: ['One Base -> Multiple specialized siblings (`Shape -> Circle, Square`).'],
  }),

  makeOopTopic({
    id: 'oop-private-inheritance',
    moduleNumber: 7,
    title: 'Private Inheritance',
    shortTitle: 'Private Inheritance',
    difficulty: 'Intermediate',
    estimatedMinutes: 18,
    subtopics: ['class D : private B', 'Implemented-In-Terms-Of', 'Blocked Outside Upcasting'],
    learningObjectives: [
      'Predict member visibility under private inheritance (`public` & `protected` become `private` in Derived).',
      'Recognize when composition is cleaner than private inheritance.',
    ],
    whatIsIt: 'Private inheritance (`class D : private B`) pulls Base’s public and protected members into Derived strictly as private helpers—blocking external callers from calling Base methods or upcasting `D*` to `B*`.',
    definition: 'Represents "implemented-in-terms-of" rather than "is-a": Derived uses Base internally, hiding Base completely from outside code.',
    whyNeedIt: 'Reuses Base internals privately without promising an external `is-a` contract.',
    detailedExplanation: [
      'Even `using Base::method;` inside Derived’s `public:` can re-expose one specific inherited helper if needed.',
      'In modern C++, Composition (`class Engine` stored as a private field) is usually clearer than private inheritance unless you need to override a `protected` virtual Base hook!',
    ],
    syntax: `class TimerEngine { public: void tick() { cout << "tick"; } };
class Watch : private TimerEngine {
public: void update() { tick(); } // caller cannot call w.tick() directly!
};`,
    workingPrinciple: ['Compiler downgrades Base public/protected visibility to `private` inside Derived.'],
    realWorldAnalogy: 'Using proprietary car parts inside your custom scooter—customers use your scooter pedals (`public`), NOT the raw internal engine controls.',
    diagramNote: 'Private inheritance seals Base interface inside Derived private barrier.',
    algorithmSteps: ['Inherit `Timer : private Clock`.', 'Expose `run()` calling private inherited `tick()`.'],
    cppCode: `#include <iostream>
using namespace std;

class Engine {
public:
    void ignite() { cout << "Engine Started"; }
};

class Car : private Engine {
public:
    void drive() { ignite(); cout << " -> Driving" << endl; }
};

int main() {
    Car c;
    c.drive(); // c.ignite() would be private & blocked here!
    return 0;
}`,
    cppInputOutput: { input: 'c.drive()', output: 'Engine Started -> Driving' },
    codeExplanations: [{ statement: 'class Car : private Engine', detail: '`ignite()` is usable inside `Car::drive()`, hidden from `main()`.' }],
    dryRun: { sampleInput: 'c.drive()', steps: [{ step: '1', variables: 'mode=private', state: 'Encapsulated Base', note: 'drive() calls internal ignite()' }], finalOutput: 'Engine Started -> Driving' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Zero runtime cost.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Embeds Base privately.' },
    commonMistakes: ['Trying `Engine* ep = &car;` with private inheritance—blocked because public "is-a" conversion does not exist!'],
    interviewQuestions: [{ question: 'What is the default inheritance specifier in C++ when writing `class D : B {}`?', answer: '`private` for `class`, `public` for `struct`!' }],
    mcq: [{ id: 'mcq-pri-1', question: 'Under `class Derived : private Base`, how are Base’s `public` members treated inside `Derived`?', options: ['Public', 'Protected', 'Private to Derived', 'Deleted'], correctIndex: 2, explanation: 'Both public and protected members of Base become `private` inside Derived.' }],
    practicePrompts: [{ id: 'pp-pri-1', question: 'Can a grandchild `SuperCar : public Car` call `ignite()` directly?', hint: 'No—it became private inside Car!', solution: 'Private inheritance stops visibility propagation to grandchildren.' }],
    revisionNotes: ['`private` inheritance: Base public/protected -> Derived private; means "implemented-in-terms-of".'],
  }),

  makeOopTopic({
    id: 'oop-protected-inheritance',
    moduleNumber: 7,
    title: 'Protected Inheritance',
    shortTitle: 'Protected Inheritance',
    difficulty: 'Intermediate',
    estimatedMinutes: 16,
    subtopics: ['class D : protected B', 'Controlled Grandchild Access', 'Visibility Matrix'],
    learningObjectives: ['Trace visibility narrowing from `public` -> `protected` across subclasses while keeping outside callers blocked.'],
    whatIsIt: 'Protected inheritance (`class D : protected B`) downgrades Base’s `public` and `protected` members to `protected` inside Derived, blocking external callers while still letting future subclasses access them.',
    definition: 'Midway between public and private inheritance: hides Base from outside code (`main()`) while remaining accessible to `Derived` and grandchildren.',
    whyNeedIt: 'Used selectively in multi-level internal framework hierarchies where child layers collaborate on internal Base helpers hidden from end users.',
    detailedExplanation: ['Summary of Inheritance Matrix: Private base members are NEVER directly accessible to Derived; Public members become min(baseAccess, inheritanceMode).'],
    syntax: `class Base { public: int x = 5; };
class Mid : protected Base {};
class Leaf : public Mid { public: int read() { return x; } };`,
    workingPrinciple: ['Clamps incoming public visibility down to protected for external callers while keeping grandchild chain open.'],
    realWorldAnalogy: 'Confidential family recipes passed to children and grandchildren (`protected`), never published on a public menu.',
    diagramNote: 'Base public -> Mid protected -> Leaf accessible, main() blocked.',
    algorithmSteps: ['Define Base.', 'Derive Mid protectedly.', 'Access inherited field inside grandchild Leaf.'],
    cppCode: `#include <iostream>
using namespace std;

class SensorBase {
public:
    int raw = 42;
};

class Filtered : protected SensorBase {};

class SmartSensor : public Filtered {
public:
    int read() { return raw; } // Grandchild still sees protected raw!
};

int main() {
    SmartSensor ss;
    cout << "Grandchild read: " << ss.read() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'SmartSensor ss', output: 'Grandchild read: 42' },
    codeExplanations: [{ statement: 'class Filtered : protected SensorBase', detail: 'Narrows `raw` to protected so `SmartSensor` inherits it while `main()` cannot.' }],
    dryRun: { sampleInput: 'ss.read()', steps: [{ step: '1', variables: 'raw=42', state: 'Protected Propagated', note: 'SmartSensor reads inherited raw cleanly' }], finalOutput: 'Grandchild read: 42' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Compile-time access rules.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Fixed subobjects.' },
    commonMistakes: ['Attempting `ss.raw` directly in `main()`—`raw` became `protected`, not `public`!'],
    interviewQuestions: [{ question: 'Under protected inheritance, what does a `protected` member of Base become in Derived?', answer: 'It remains `protected` in Derived.' }],
    mcq: [{ id: 'mcq-prt-1', question: 'What happens to a `public` member of Base under `protected` inheritance?', options: ['Stays public', 'Becomes protected in Derived (usable by Derived & children, blocked in main)', 'Becomes private to Derived', 'Compiler error'], correctIndex: 1, explanation: 'Public members narrow to `protected` in Derived.' }],
    practicePrompts: [{ id: 'pp-prt-1', question: 'Write the 3x3 Inheritance Access Table (Base public/protected/private x public/protected/private inheritance).', hint: 'Rule: result = tighter of (member visibility, inheritance mode); Base private = always hidden.', solution: 'Public preserves; Protected caps at protected; Private caps everything at private.' }],
    revisionNotes: ['Protected inheritance caps Base public -> protected; blocks `main()`, keeps grandchildren open.'],
  }),

  makeOopTopic({
    id: 'oop-public-inheritance',
    moduleNumber: 7,
    title: 'Public Inheritance',
    shortTitle: 'Public Inheritance',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['class D : public B', 'Preserves Interface', 'Liskov Substitution Principle'],
    learningObjectives: ['Explain why `public` inheritance is the standard OOP inheritance mode representing strict `is-a` substitutability.'],
    whatIsIt: 'Public inheritance (`class D : public B`) preserves Base’s `public` members as `public` and `protected` members as `protected` in Derived, enabling full polymorphism and upcasting.',
    definition: 'Satisfies the Liskov Substitution Principle: anywhere code expects a `Base&` or `Base*`, a `Derived` object can be substituted safely.',
    whyNeedIt: 'Enables polymorphism, interface contracts, and reusable frameworks (99% of real-world C++ inheritance uses `public`).',
    detailedExplanation: ['`public` members stay `public`, `protected` stay `protected`, and `private` stay inaccessible directly.'],
    syntax: `class Button : public Widget { };`,
    workingPrinciple: ['Base public API becomes part of Derived’s public API unchanged.'],
    realWorldAnalogy: 'A SportsCar IS-A Car—every Car control (steering wheel, brakes, headlights) stays publicly usable identically.',
    diagramNote: 'Public inheritance preserves Base API contract -> allows Base* polymorphism.',
    algorithmSteps: ['Derive Developer publicly from Employee.', 'Invoke Base method directly from `main()`.'],
    cppCode: `#include <iostream>
using namespace std;

class Employee {
public:
    void clockIn() { cout << "Clocked In -> "; }
};

class Developer : public Employee {
public:
    void code() { cout << "Writing C++" << endl; }
};

int main() {
    Developer dev;
    dev.clockIn();
    dev.code();
    return 0;
}`,
    cppInputOutput: { input: 'dev.clockIn(), dev.code()', output: 'Clocked In -> Writing C++' },
    codeExplanations: [{ statement: 'dev.clockIn();', detail: 'Publicly inherited Base method works directly from `main()`.' }],
    dryRun: { sampleInput: 'Developer dev', steps: [{ step: '1', variables: 'Clocked In -> Writing C++', state: 'Substitutable', note: 'Public API preserved intact' }], finalOutput: 'Clocked In -> Writing C++' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Zero dispatch overhead for non-virtual calls.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Standard subobject embedding.' },
    commonMistakes: ['Omitting the keyword `public` in `class Derived : Base`—defaulting accidentally to `private` inheritance!'],
    interviewQuestions: [{ question: 'Which inheritance mode supports Liskov Substitution (`Base* p = new Derived()`) externally?', answer: 'ONLY `public` inheritance!' }],
    mcq: [{ id: 'mcq-pub-1', question: 'If you write `class Dog : Animal {};` without an access keyword, which inheritance mode does C++ pick?', options: ['public', 'protected', 'private', 'virtual'], correctIndex: 2, explanation: '`class` defaults to `private` inheritance! Always explicitly write `: public Base`.' }],
    practicePrompts: [{ id: 'pp-pub-1', question: 'Test what happens if you change `public` to `private` in `Developer : public Employee`.', hint: 'Look at `dev.clockIn()` inside `main()`.', solution: 'Compile error: `clockIn()` becomes private/inaccessible from `main()`.' }],
    revisionNotes: ['Always explicitly write `: public Base` for `is-a` inheritance; `class` defaults to `private`!'],
  }),

  makeOopTopic({
    id: 'oop-function-overriding',
    moduleNumber: 7,
    title: 'Overriding Member Functions',
    shortTitle: 'Function Overriding',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['Redefining Base Method', 'override Keyword', 'Calling Base::method()'],
    learningObjectives: [
      'Override a Base method cleanly in Derived with matching signature.',
      'Use `override` to catch accidental signature typos at compile time and call `Base::fn()` when extending behavior.',
    ],
    whatIsIt:
      'Function overriding occurs when a Derived class defines a member function with the exact same name and signature as a Base class function to provide specialized behavior.',
    definition:
      'Unlike overloading (same scope, different parameters), overriding redefines a matching signature across a Base -> Derived inheritance boundary.',
    whyNeedIt:
      'Allows specialized subclasses (`SavingsAccount::interest()`) to refine generic Base behavior cleanly while still optionally delegating to `Base::interest()`.',
    detailedExplanation: [
      'Always use C++11 `override` on virtual overrides so forgetting `const` or mistyping parameter types triggers an immediate compiler error instead of silently hiding the Base method!',
      'Inside Derived, invoke the original parent implementation explicitly with `Base::fn()`.',
    ],
    syntax: `class Base { public: virtual void show() { cout << "Base"; } };
class Derived : public Base {
public:
    void show() override { Base::show(); cout << " + Derived"; }
};`,
    workingPrinciple: ['Derived replaces/extends Base method for Derived instances; virtual makes it work via `Base*` too!'],
    realWorldAnalogy: 'A basic Tax Calculator calculates flat 10%, while an Export Tax subclass overrides it to compute 0% duty.',
    diagramNote: 'Derived::show() overrides Base::show() while optionally chaining Base::show().',
    algorithmSteps: ['Define Base speak().', 'Override speak() in Cat.', 'Call Base::speak() inside Cat or call overridden version directly.'],
    cppCode: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void sound() { cout << "Generic sound" << endl; }
};

class Dog : public Animal {
public:
    void sound() override { cout << "Woof!" << endl; }
};

int main() {
    Dog d;
    d.sound();
    return 0;
}`,
    cppInputOutput: { input: 'Dog d; d.sound()', output: 'Woof!' },
    codeExplanations: [{ statement: 'void sound() override', detail: 'Redefines Animal::sound with compiler-verified signature match.' }],
    dryRun: { sampleInput: 'Dog d', steps: [{ step: '1', variables: 'dispatch=Dog::sound', state: 'Overridden', note: 'Executes Woof!' }], finalOutput: 'Woof!' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Single vtable/direct jump.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Shared per-class vtable if virtual.' },
    commonMistakes: ['Missing `const` or differing parameter types without `override`—creating accidental name hiding instead of overriding!'],
    interviewQuestions: [{ question: 'Key differences between Function Overloading vs Overriding?', answer: 'Overloading: same class/scope, different parameters, compile-time. Overriding: Base/Derived hierarchy, exact same signature, enables runtime polymorphism.' }],
    mcq: [{ id: 'mcq-ovr-1', question: 'What is the main benefit of adding the C++11 `override` specifier on a derived virtual method?', options: ['Makes it faster at runtime', 'Makes the compiler catch signature mismatches if it does not actually override a Base virtual function', 'Automatically makes it static', 'Calls Base:: method automatically'], correctIndex: 1, explanation: '`override` guarantees compile-time verification of virtual method signatures.' }],
    practicePrompts: [{ id: 'pp-ovr-1', question: 'Inside `Dog::sound()`, print `"Animal -> Woof!"` by calling `Animal::sound()` first.', hint: 'Qualify with `Animal::`.', solution: 'Animal::sound(); cout << "Woof!";' }],
    revisionNotes: ['Overriding = same signature across Base -> Derived; always mark virtual overrides with `override`.'],
  }),

  makeOopTopic({
    id: 'oop-ctor-dtor-order',
    moduleNumber: 7,
    title: 'Order of Execution of Constructors and Destructors',
    shortTitle: 'Ctor & Dtor Execution Order',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['Top-Down Construction', 'Bottom-Up Destruction', 'Member Subobject Order'],
    learningObjectives: [
      'Predict exact construction and destruction traces across multi-level hierarchies and member objects.',
    ],
    whatIsIt:
      'In inheritance, C++ strictly builds objects bottom-to-top from the highest Base class down to Derived, and destroys them in exact reverse order from Derived up to Base.',
    definition:
      'Construction order: Virtual Bases -> Direct Bases (left-to-right) -> Non-static Members (declaration order) -> Derived Constructor Body. Destruction runs in exact reverse LIFO order.',
    whyNeedIt:
      'Ensures Base state is valid BEFORE Derived relies on it, and Derived cleans up its own extensions BEFORE Base tears down shared foundations.',
    detailedExplanation: ['Think of constructing a house: Base foundation FIRST, then Derived roof. Demolishing a house removes the Derived roof FIRST, then the Base foundation!'],
    syntax: `// Creating Derived: Base() -> Derived()
// Exiting scope:   ~Derived() -> ~Base()`,
    workingPrinciple: ['Compiler chains Base ctor before Derived body and Derived dtor before Base dtor automatically.'],
    realWorldAnalogy: 'Putting on socks (Base) before shoes (Derived); taking off shoes (`~Derived`) before socks (`~Base`)!',
    diagramNote: 'Ctor: Base -> Derived | Dtor: ~Derived -> ~Base LIFO sequence.',
    algorithmSteps: ['Construct Derived inside main().', 'Observe printed Base -> Derived ctor and ~Derived -> ~Base dtor logs.'],
    cppCode: `#include <iostream>
using namespace std;

class Base {
public:
    Base()  { cout << "+Base "; }
    ~Base() { cout << "-Base "; }
};

class Derived : public Base {
public:
    Derived()  { cout << "+Derived "; }
    ~Derived() { cout << "-Derived "; }
};

int main() {
    Derived d;
    return 0;
}`,
    cppInputOutput: { input: 'Derived d', output: '+Base +Derived -Derived -Base' },
    codeExplanations: [{ statement: 'Derived d;', detail: 'Constructs Base before Derived; destroys Derived before Base on return.' }],
    dryRun: {
      sampleInput: 'Derived d',
      steps: [
        { step: '1', variables: '+Base -> +Derived', state: 'Constructing', note: 'Base built first' },
        { step: '2', variables: '-Derived -> -Base', state: 'Unwinding', note: 'Derived destroyed first' },
      ],
      finalOutput: '+Base +Derived -Derived -Base',
    },
    timeComplexity: { best: 'O(depth)', average: 'O(depth)', worst: 'O(depth)', explanation: 'Linear in hierarchy depth.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'No extra runtime data.' },
    commonMistakes: ['Calling a virtual method inside a Base constructor expecting Derived’s override to run—during Base(), the object IS STILL ONLY Base!'],
    interviewQuestions: [{ question: 'Why should you NEVER call virtual functions from a constructor or destructor?', answer: 'During `Base()`, the Derived subobject has not been constructed yet (and during `~Base()`, Derived is already destroyed), so C++ dispatches statically to Base!' }],
    mcq: [{ id: 'mcq-cdo-1', question: 'Given `Base -> Mid -> Leaf`, what is the exact destructor call order when a `Leaf` object leaves scope?', options: ['~Base -> ~Mid -> ~Leaf', '~Leaf -> ~Mid -> ~Base', '~Mid -> ~Leaf -> ~Base', 'Only ~Leaf runs'], correctIndex: 1, explanation: 'Destructors always unwind in strict reverse construction order: Leaf -> Mid -> Base.' }],
    practicePrompts: [{ id: 'pp-cdo-1', question: 'Add a member `Logger log;` inside `Derived`—does `Logger()` run before or after `Base()`?', hint: 'Order: Base -> Members -> Derived body.', solution: '`Base()` -> `Logger()` -> `Derived body`!' }],
    revisionNotes: ['Build: Base -> Members -> Derived; Destroy: ~Derived -> ~Members -> ~Base.'],
  }),

  makeOopTopic({
    id: 'oop-inheritance-ambiguity',
    moduleNumber: 7,
    title: 'Resolving Ambiguities in Inheritance',
    shortTitle: 'Inheritance Ambiguity Resolution',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['Multiple Base Name Clash', 'Scope Qualification Base::fn()', 'Wrapper Override'],
    learningObjectives: [
      'Resolve member function ambiguity in multiple inheritance using explicit `Base::method()` scope qualification.',
    ],
    whatIsIt:
      'Ambiguity in inheritance happens when two or more Base classes define members with the exact same name and a Derived object calls that name without qualification.',
    definition:
      'When `B1::show()` and `B2::show()` both exist, calling `d.show()` fails with an ambiguity compile error unless resolved via `d.B1::show()` or a wrapper `D::show()`.',
    whyNeedIt:
      'Essential when combining independent utility classes/mixins cleanly without renaming their existing APIs.',
    detailedExplanation: [
      'Resolution 1 (Call Site): `obj.BaseA::greet();`',
      'Resolution 2 (Derived Wrapper): Define `void greet() { BaseA::greet(); }` inside `Derived`.',
    ],
    syntax: `obj.A::show(); // Explicit scope resolution
obj.B::show();`,
    workingPrinciple: ['Scope qualifier `::` tells the compiler unambiguously which Base subobject offset and method to select.'],
    realWorldAnalogy: 'Having two friends named "Sam" in the same room—calling "Sam Patel" (`Patel::Sam`) resolves who should answer.',
    diagramNote: 'Both A::ping and B::ping -> resolved cleanly via A::ping().',
    algorithmSteps: ['Define `show()` in both PrinterA and PrinterB.', 'Call `obj.PrinterA::show()`.'],
    cppCode: `#include <iostream>
using namespace std;

class PrinterA { public: void print() { cout << "Laser "; } };
class PrinterB { public: void print() { cout << "Inkjet"; } };

class Combo : public PrinterA, public PrinterB {};

int main() {
    Combo c;
    c.PrinterA::print();
    c.PrinterB::print();
    cout << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Combo c', output: 'Laser Inkjet' },
    codeExplanations: [{ statement: 'c.PrinterA::print();', detail: 'Selects PrinterA::print unambiguously via scope resolution.' }],
    dryRun: { sampleInput: 'Combo c', steps: [{ step: '1', variables: 'Laser + Inkjet', state: 'Disambiguated', note: 'Both base methods invoked cleanly' }], finalOutput: 'Laser Inkjet' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Resolved statically at compile time.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Zero runtime overhead.' },
    commonMistakes: ['Calling `c.print()` directly when both bases have `print()`.'],
    interviewQuestions: [{ question: 'If `Base` has `f(int)` and `Derived` defines `f(double)`, do they overload cleanly?', answer: 'Caution! By default `Derived::f` HIDES `Base::f` (name hiding!). Add `using Base::f;` inside Derived to bring Base’s overload into scope.' }],
    mcq: [{ id: 'mcq-ia-1', question: 'If `class C : public A, public B` inherits `run()` from BOTH A and B, how can `C c;` call A’s `run()`?', options: ['c.run(A)', 'c.A::run()', 'c->run()', 'A.c::run()'], correctIndex: 1, explanation: 'Use object + Base scope qualifier: `c.A::run();`.' }],
    practicePrompts: [{ id: 'pp-ia-1', question: 'Add a unified `Combo::printBoth()` method calling both parents cleanly.', hint: 'Call `PrinterA::print()` and `PrinterB::print()` inside.', solution: 'void printBoth() { PrinterA::print(); PrinterB::print(); }' }],
    revisionNotes: ['Use `obj.Base::fn()` or `using Base::fn;` inside Derived to resolve clashes cleanly.'],
  }),

  makeOopTopic({
    id: 'oop-virtual-base-class',
    moduleNumber: 7,
    title: 'Virtual Base Class',
    shortTitle: 'Diamond Problem & Virtual Base',
    difficulty: 'Advanced',
    estimatedMinutes: 25,
    subtopics: ['Diamond Problem', 'Duplicate Ancestor Copy', 'virtual public Base'],
    learningObjectives: [
      'Diagnose the Diamond Problem (`A -> B & C -> D`) causing duplicate copies of `A`.',
      'Eliminate duplication cleanly with `virtual` base inheritance (`class B : virtual public A`).',
    ],
    whatIsIt:
      'A `virtual` base class guarantees that when a diamond hierarchy inherits a common grandparent through multiple paths, only ONE single shared instance of that grandparent exists in the final derived object.',
    definition:
      '`class B : virtual public A {}; class C : virtual public A {}; class D : public B, public C {};` prevents duplicate `A` subobjects inside `D`.',
    whyNeedIt:
      'Without `virtual`, `D` contains TWO separate copies of `A::id`, wasting memory and making `d.id` ambiguous!',
    detailedExplanation: [
      'In a diamond (`Device -> Printer, Scanner -> AllInOne`), `virtual` belongs on the intermediate classes (`Printer` and `Scanner`), NOT on `AllInOne` alone!',
      'Notice initialization quirk: the most-derived class (`AllInOne`) directly constructs the virtual base `Device` subobject once.',
    ],
    syntax: `class Device { public: int id = 101; };
class Printer : virtual public Device {};
class Scanner : virtual public Device {};
class AllInOne : public Printer, public Scanner {};`,
    workingPrinciple: ['Stores offset pointers (`vbptr`) from intermediate branches to ONE single shared virtual Device instance.'],
    realWorldAnalogy: 'An All-In-One printer/scanner shares ONE single power cord (`virtual Device`) rather than dragging two separate power cords inside one casing.',
    diagramNote: 'Diamond resolved: Printer & Scanner link via virtual base pointers to ONE shared Device.',
    algorithmSteps: ['Define `Device` with `id = 101`.', 'Inherit `virtual public Device` in Printer & Scanner.', 'Read `aio.id` unambiguously in AllInOne!'],
    cppCode: `#include <iostream>
using namespace std;

class Device {
public:
    int id = 101;
};

class Printer : virtual public Device {};
class Scanner : virtual public Device {};

class AllInOne : public Printer, public Scanner {};

int main() {
    AllInOne aio;
    cout << "Single shared Device ID = " << aio.id << endl;
    return 0;
}`,
    cppInputOutput: { input: 'AllInOne aio', output: 'Single shared Device ID = 101' },
    codeExplanations: [{ statement: ': virtual public Device', detail: 'Shares one unique Device subobject instead of duplicating it across Printer & Scanner.' }],
    dryRun: {
      sampleInput: 'AllInOne aio',
      steps: [
        { step: '1', variables: 'Device(101)', state: 'Shared Single Copy', note: 'Constructed once at AllInOne initialization' },
        { step: '2', variables: 'aio.id=101', state: 'Unambiguous', note: 'Reads 101 directly without error' },
      ],
      finalOutput: 'Single shared Device ID = 101',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Fast vbptr offset lookup.' },
    spaceComplexity: { auxiliary: 'Saves duplicate Base', explanation: 'One shared Device subobject instead of two.' },
    commonMistakes: ['Writing `virtual` on `AllInOne` instead of `Printer` and `Scanner`—it MUST be on both intermediate parents!'],
    interviewQuestions: [{ question: 'Who invokes the constructor of a `virtual` base class in a diamond hierarchy?', answer: 'The most-derived class (`AllInOne`) calls the virtual base constructor directly; intermediate `Printer`/`Scanner` base initializers for it are bypassed.' }],
    mcq: [{ id: 'mcq-vbc-1', question: 'Where must the `virtual` keyword be placed to resolve the Diamond Problem `A -> B,C -> D`?', options: ['On `D : virtual public B, C`', 'On BOTH intermediate classes `B : virtual public A` and `C : virtual public A`', 'Inside `A` only', 'On destructor of `A`'], correctIndex: 1, explanation: 'Intermediate classes must declare `virtual` inheritance from the common grandparent.' }],
    practicePrompts: [{ id: 'pp-vbc-1', question: 'Verify `Printer` and `Scanner` observe updates made to `aio.id = 999`.', hint: 'Both branches alias the exact same `Device` copy!', solution: 'Setting `aio.id = 999` updates `Printer::id` and `Scanner::id` simultaneously.' }],
    revisionNotes: ['Place `virtual public Grandparent` on intermediate diamond classes to share 1 subobject.'],
  }),

  makeOopTopic({
    id: 'oop-aggregation-composition',
    moduleNumber: 7,
    title: 'Aggregation and Composition',
    shortTitle: 'Aggregation & Composition',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['has-a Relationships', 'Composition (Strict Ownership)', 'Aggregation (Shared/Borrowed)'],
    learningObjectives: [
      'Distinguish Composition (strong part-of ownership; lifetime coupled) from Aggregation (weak has-a link; lifetime independent).',
      'Apply "Prefer Composition over Inheritance" cleanly in C++.',
    ],
    whatIsIt:
      'Both Aggregation and Composition model "has-a" relationships by embedding or referencing helper objects inside a class rather than inheriting from them.',
    definition:
      'Composition (`Car` owns `Engine engine;` by value / `unique_ptr`) ties child lifetime strictly to parent (`~Car` destroys `Engine`). Aggregation (`Department` holds `Professor*` or `Professor&`) lets referenced objects outlive the container.',
    whyNeedIt:
      'Rigid inheritance hierarchies break easily ("is a Square really a Rectangle with independent setWidth?"). Composition keeps architectures modular and swappable!',
    detailedExplanation: [
      'Composition example: House HAS Rooms (destroying House destroys its Rooms; member declared by value `Engine eng;`).',
      'Aggregation example: Library HAS Students (closing Library does NOT destroy Students; stored via non-owning pointer/reference).',
    ],
    syntax: `class Engine { public: int hp = 150; };
class Car {
    Engine engine; // Composition: owned directly inside Car
};
class Team {
    Person* lead;  // Aggregation: non-owning link
};`,
    workingPrinciple: ['Composed members construct before outer body and destruct right after outer body automatically.'],
    realWorldAnalogy: 'A Car’s welded Engine (Composition—built and scrapped with the Car) vs a Car’s Driver (Aggregation—steps out cleanly when the Car stops).',
    diagramNote: 'Car strictly owns Engine (Composition); Department references external Teacher (Aggregation).',
    algorithmSteps: ['Embed Engine inside Car (Composition).', 'Reference external Owner via pointer (Aggregation).'],
    cppCode: `#include <iostream>
using namespace std;

class Engine {
public:
    int hp;
    Engine(int h) : hp(h) {}
};

class Car {
    Engine eng; // Composition: strictly owned
public:
    Car(int h) : eng(h) {}
    void spec() { cout << "Car with " << eng.hp << "HP engine" << endl; }
};

int main() {
    Car c(180);
    c.spec();
    return 0;
}`,
    cppInputOutput: { input: 'Car(180)', output: 'Car with 180HP engine' },
    codeExplanations: [{ statement: 'Engine eng;', detail: 'Owned strictly as a value member inside Car; dies automatically when Car is destroyed.' }],
    dryRun: { sampleInput: 'Car(180)', steps: [{ step: '1', variables: 'eng.hp=180', state: 'Composed', note: 'Engine constructed before Car body' }], finalOutput: 'Car with 180HP engine' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Zero indirection for direct value composition.' },
    spaceComplexity: { auxiliary: 'sizeof(Engine)', explanation: 'Stored inline inside Car object.' },
    commonMistakes: ['Deleting an Aggregated non-owning pointer inside `~Container()` (destroys an object owned elsewhere!).'],
    interviewQuestions: [{ question: 'Why is "Favor Composition over Inheritance" a core OOP principle?', answer: 'Composition avoids tight white-box coupling, supports swapping behaviors at runtime, and avoids diamond/fragile base bugs.' }],
    mcq: [{ id: 'mcq-ac-1', question: 'Which statement accurately distinguishes Composition from Aggregation?', options: ['Composition has independent child lifetime; Aggregation couples lifetimes', 'Composition couples part lifetime strictly to the owner; Aggregation uses non-owning references with independent lifetimes', 'They are identical keywords in C++', 'Aggregation uses private inheritance'], correctIndex: 1, explanation: 'In Composition, destroying the whole destroys its parts; in Aggregation, parts survive independently.' }],
    practicePrompts: [{ id: 'pp-ac-1', question: 'Model `University` aggregating `Department*` vs `Building` composing `Room rooms[10]`.', hint: 'Identify which part can exist independently.', solution: 'Rooms depend strictly on the Building (Composition); Departments may reorganize across Universities (Aggregation).' }],
    revisionNotes: ['Composition = owned (`T member;` or `unique_ptr<T>`); Aggregation = borrowed (`T*` / `T&`).'],
  }),
];
