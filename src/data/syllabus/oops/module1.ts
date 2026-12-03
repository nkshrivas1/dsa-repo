import { TopicDefinition } from '../../../types/syllabus';
import { makeOopTopic } from './factory';

export const OOPS_MODULE1_TOPICS: TopicDefinition[] = [
  makeOopTopic({
    id: 'oop-intro-concepts',
    moduleNumber: 1,
    title: 'Introduction to Concepts of OOP and OOP Languages',
    shortTitle: 'OOP Concepts & Languages',
    difficulty: 'Beginner',
    estimatedMinutes: 25,
    subtopics: ['Encapsulation', 'Abstraction', 'Inheritance', 'Polymorphism', 'C++ / Java / Python'],
    learningObjectives: [
      'Define the four core pillars of Object-Oriented Programming.',
      'Compare popular OOP languages including C++, Java, Python, and C#.',
      'Identify why large software systems evolved from procedural scripts to OOP objects.',
    ],
    whatIsIt:
      'Object-Oriented Programming (OOP) is a software design paradigm that organizes programs around self-contained objects combining state (data) and behavior (methods), rather than disconnected global functions.',
    definition:
      'OOP models real-world entities as objects built upon four pillars: Encapsulation (bundling & hiding data), Abstraction (exposing essential contracts), Inheritance (reusing hierarchies), and Polymorphism (uniform interface with specialized behavior).',
    whyNeedIt:
      'In large codebases, global variables mutated by dozens of functions become fragile and hard to debug. OOP isolates internal state behind clean interfaces so teams can modify internals without breaking callers.',
    detailedExplanation: [
      'Encapsulation wraps data fields and member functions inside a class and restricts direct external tampering via private access.',
      'Abstraction hides complex implementation details—callers only see what an object can do (e.g. deposit(amt)), not internal bookkeeping.',
      'Inheritance allows specialized classes (Derived) to reuse and extend attributes and behaviors of general classes (Base).',
      'Polymorphism enables a single base interface (e.g. draw()) to trigger specialized behavior depending on the actual runtime object type.',
      'Historically, Simula 67 introduced classes, Smalltalk popularized pure OOP, and Bjarne Stroustrup extended C with classes to create C++ in 1979.',
    ],
    syntax: `class Entity {
private:
    int state;      // Hidden data (Encapsulation)
public:
    void setState(int s); // Public contract (Abstraction)
};`,
    workingPrinciple: [
      'Programmers design blueprints (classes) specifying invariants and methods.',
      'At runtime, objects are instantiated with their own private state.',
      'Objects communicate exclusively by invoking each other’s public methods (message passing).',
    ],
    realWorldAnalogy:
      'Think of an ATM machine: internal cash vaults and ledger state are private (Encapsulation), the keypad exposes only Withdraw/Balance buttons (Abstraction), and different banks share the ATM interface while implementing custom backends (Polymorphism).',
    diagramNote: 'Blueprint Class -> Encapsulated Account Object (acc1, acc2) with private balance and public deposit().',
    algorithmSteps: [
      'Identify core domain entities (e.g. BankAccount).',
      'Keep raw data fields under private access.',
      'Expose validated public methods to maintain invariants.',
      'Instantiate independent objects per entity.',
    ],
    cppCode: `#include <iostream>
using namespace std;

class BankAccount {
private:
    int balance; // Encapsulated internal state
public:
    BankAccount(int initial) {
        balance = initial >= 0 ? initial : 0;
    }
    void deposit(int amount) {
        if (amount > 0) balance += amount;
    }
    int getBalance() const { return balance; }
};

int main() {
    BankAccount acc(500);
    acc.deposit(250);
    cout << "Balance = " << acc.getBalance() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Initial = 500, deposit = 250', output: 'Balance = 750' },
    codeExplanations: [
      { statement: 'private: int balance;', detail: 'Blocks external functions from corrupting balance with negative numbers directly.' },
      { statement: 'void deposit(int amount)', detail: 'Public method enforcing validation invariant (amount > 0) before mutation.' },
    ],
    dryRun: {
      sampleInput: 'initial=500, deposit=250',
      steps: [
        { step: '1', variables: 'balance=500', state: 'Constructed', note: 'acc initialized safely with 500' },
        { step: '2', variables: 'amount=250', state: 'Validated', note: '250 > 0 passes guard' },
        { step: '3', variables: 'balance=750', state: 'Updated', note: 'getBalance() returns 750' },
      ],
      finalOutput: 'Balance = 750',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Encapsulated accessors compile directly to offset reads/writes.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Each BankAccount object stores only sizeof(int) = 4 bytes for balance.' },
    commonMistakes: [
      'Confusing Abstraction (hiding complexity at interface level) with Encapsulation (bundling + protecting data).',
      'Making every member public, which defeats encapsulation invariants.',
    ],
    interviewQuestions: [
      { question: 'What are the 4 pillars of OOP?', answer: 'Encapsulation, Abstraction, Inheritance, and Polymorphism.' },
      { question: 'Why is C++ not considered a "pure" OOP language like Smalltalk?', answer: 'C++ supports primitive types, global functions, and procedural programming alongside OOP.' },
    ],
    mcq: [
      {
        id: 'mcq-oop-1',
        question: 'Which OOP pillar protects internal object data from arbitrary external mutation?',
        options: ['Inheritance', 'Encapsulation', 'Recursion', 'Overloading'],
        correctIndex: 1,
        explanation: 'Encapsulation bundles data and methods together and restricts direct external access via visibility specifiers.',
      },
    ],
    practicePrompts: [
      { id: 'pp-oop-1', question: 'Model a Thermostat class that clamps temperature between 16 and 30 degrees.', hint: 'Keep temp private and enforce bounds inside setTemp().', solution: 'Validate t >= 16 && t <= 30 before assigning temp.' },
    ],
    revisionNotes: [
      '4 Pillars: Encapsulation, Abstraction, Inheritance, Polymorphism.',
      'Simula -> Smalltalk -> C++ (multi-paradigm systems + OOP language).',
    ],
  }),

  makeOopTopic({
    id: 'oop-cin-cout-streams',
    moduleNumber: 1,
    title: 'Reading and Writing Data Using cin and cout',
    shortTitle: 'I/O Streams (cin & cout)',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['iostream Header', 'cin >> Extraction', 'cout << Insertion', 'Cascading I/O'],
    learningObjectives: [
      'Use cin with >> (extraction) and cout with << (insertion) safely.',
      'Cascade multiple values in a single cin or cout expression.',
      'Understand why stream I/O improves type safety over C printf/scanf.',
    ],
    whatIsIt:
      'C++ performs console input and output through type-safe stream objects: cin (standard input stream, istream) using the >> extraction operator, and cout (standard output stream, ostream) using the << insertion operator.',
    definition:
      'cin and cout are pre-instantiated global objects in <iostream> representing keyboard input and console output streams with overloaded shift operators >> and <<.',
    whyNeedIt:
      'Unlike C scanf("%d", &x), which crashes or corrupts memory on wrong format specifiers, cin and cout deduce variable types at compile time and allow chaining cleanly.',
    detailedExplanation: [
      'cout << expr inserts characters into stdout and returns a reference to cout, enabling chaining: cout << a << " " << b.',
      'cin >> var skips leading whitespace, parses tokens according to var’s type, and returns cin for chaining: cin >> a >> b.',
      'endl inserts a newline AND flushes the output buffer immediately, whereas "\\n" prints a newline without forcing a costly OS flush.',
    ],
    syntax: `#include <iostream>
cin >> var1 >> var2;
cout << "Result: " << var1 + var2 << endl;`,
    workingPrinciple: [
      'Characters typed on keyboard enter an OS/stdin buffer.',
      '>> extracts whitespace-delimited tokens into typed C++ variables.',
      '<< formats variables into characters pushed onto the stdout buffer.',
    ],
    realWorldAnalogy:
      'Streams behave like conveyor belts: >> lifts items off the input belt into boxes (variables), while << places labeled boxes onto the display belt (console).',
    diagramNote: 'stdin buffer --(cin >>)--> Program Variables --(cout <<)--> stdout console.',
    algorithmSteps: [
      'Include <iostream> and import std namespace (or use std::).',
      'Declare typed variables before reading into them.',
      'Read inputs sequentially via cin >> a >> b.',
      'Print labeled outputs via cout << ... << endl.',
    ],
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int a = 12, b = 8;
    // Tip: edit values or provide stdin when running with cin
    cin >> a >> b;
    int sum = a + b;
    cout << "Sum=" << sum << " | Product=" << (a * b) << endl;
    return 0;
}`,
    cppInputOutput: { input: '12 8 (stdin)', output: 'Sum=20 | Product=96' },
    codeExplanations: [
      { statement: 'cin >> a >> b;', detail: 'Reads first token into a and second token into b using chained istream& returns.' },
      { statement: 'cout << ... << endl;', detail: 'Formats text and numbers into stdout and flushes the buffer.' },
    ],
    dryRun: {
      sampleInput: '15 4',
      steps: [
        { step: '1', variables: 'a=15', state: 'Extracted', note: 'First integer token read from stdin' },
        { step: '2', variables: 'b=4', state: 'Extracted', note: 'Second integer token read from stdin' },
        { step: '3', variables: 'sum=19', state: 'Printed', note: 'cout prints Sum=19 | Product=60' },
      ],
      finalOutput: 'Sum=19 | Product=60',
    },
    timeComplexity: { best: 'O(k)', average: 'O(k)', worst: 'O(k)', explanation: 'Linear in the number of characters k parsed or printed.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Uses fixed internal stream buffer.' },
    commonMistakes: [
      'Reversing arrow direction (cout >> x or cin << x causes compile errors).',
      'Mixing cin >> num with getline(cin, str) without discarding the leftover newline.',
    ],
    interviewQuestions: [
      { question: 'Why does cout << a << b work as a single statement?', answer: 'operator<< returns ostream& (reference to cout), allowing left-to-right cascading.' },
      { question: 'What is the difference between endl and "\\n"?', answer: 'endl inserts a newline AND flushes the output stream buffer; "\\n" only emits a newline.' },
    ],
    mcq: [
      {
        id: 'mcq-io-1',
        question: 'Which operator is called the stream extraction operator in C++?',
        options: ['<<', '>>', '->', '::'],
        correctIndex: 1,
        explanation: '>> extracts formatted data from an input stream like cin into variables.',
      },
    ],
    practicePrompts: [
      { id: 'pp-io-1', question: 'Write a program reading 3 integers via chained cin and printing their average.', hint: 'Divide sum by 3.0 to keep decimal precision.', solution: 'cin >> a >> b >> c; cout << (a + b + c) / 3.0;' },
    ],
    revisionNotes: [
      '<< = insertion (to cout); >> = extraction (from cin).',
      'Prefer "\\n" over endl inside tight loops to avoid repeated buffer flushes.',
    ],
  }),

  makeOopTopic({
    id: 'oop-creating-classes',
    moduleNumber: 1,
    title: 'Creating Classes',
    shortTitle: 'Creating Classes',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['class Keyword', 'Data Members', 'Member Functions', 'Access Labels', 'Semicolon Rule'],
    learningObjectives: [
      'Declare a valid C++ class with private data members and public methods.',
      'Understand that a class definition is a zero-byte compile-time blueprint.',
      'Remember the mandatory trailing semicolon after the class closing brace.',
    ],
    whatIsIt:
      'A class in C++ is a user-defined blueprint that specifies the data layout (member variables) and behavior (member functions) shared by all objects of that type.',
    definition:
      'Declared using `class ClassName { access_specifier: members; };`, a class creates a new user-defined data type without allocating instance memory on its own.',
    whyNeedIt:
      'Without classes, developers must pass loose variables between functions without structural guarantees or compiler-enforced invariants.',
    detailedExplanation: [
      'Members inside a class default to private accessibility unless explicitly labeled public or protected.',
      'Data members describe object state (e.g. width, height), while member functions operate directly on that state.',
      'Because a class definition can also declare variables immediately after }, C++ requires a trailing semicolon `;` after the closing brace.',
    ],
    syntax: `class Rectangle {
private:
    int width, height;
public:
    void setDimensions(int w, int h);
    int area();
}; // trailing semicolon required!`,
    workingPrinciple: [
      'The compiler parses the class declaration to build a type table and symbol offsets.',
      'No RAM is allocated for width/height until an object of type Rectangle is declared.',
    ],
    realWorldAnalogy:
      'An architectural house blueprint defines room sizes and door placements on paper—it occupies zero physical land until builders construct actual houses from it.',
    diagramNote: 'Blueprint class Rectangle (0 runtime instance memory) ready to instantiate objects.',
    algorithmSteps: [
      'Choose a PascalCase class name.',
      'Place internal state under private:.',
      'Place public API functions under public:.',
      'Terminate the definition with };.',
    ],
    cppCode: `#include <iostream>
using namespace std;

class Rectangle {
private:
    int width = 0, height = 0;
public:
    void setDimensions(int w, int h) {
        width = w;
        height = h;
    }
    int area() { return width * height; }
};

int main() {
    Rectangle box;
    box.setDimensions(6, 4);
    cout << "Rectangle Area = " << box.area() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'w=6, h=4', output: 'Rectangle Area = 24' },
    codeExplanations: [
      { statement: 'private: int width = 0, height = 0;', detail: 'In-class member defaults ensure uninitialized fields do not hold garbage.' },
      { statement: '};', detail: 'Marks the end of the class type declaration.' },
    ],
    dryRun: {
      sampleInput: 'box.setDimensions(6, 4)',
      steps: [
        { step: '1', variables: 'box.width=0, height=0', state: 'Allocated', note: 'Object created with default members' },
        { step: '2', variables: 'width=6, height=4', state: 'Configured', note: 'setDimensions mutates private fields' },
        { step: '3', variables: 'area=24', state: 'Returned', note: 'area() computes 6 * 4 = 24' },
      ],
      finalOutput: 'Rectangle Area = 24',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Class field read/write is constant-time offset access.' },
    spaceComplexity: { auxiliary: 'O(sizeof(members))', explanation: 'Class definition uses 0 bytes; each Rectangle object uses 8 bytes.' },
    commonMistakes: [
      'Forgetting the trailing semicolon }; after the class declaration.',
      'Assuming class members are public by default (in C++ classes default to private).',
    ],
    interviewQuestions: [
      { question: 'How much memory does a class definition itself allocate?', answer: 'Zero bytes for instances until objects are created (except static fields).' },
    ],
    mcq: [
      {
        id: 'mcq-cls-1',
        question: 'What is the default access level for members inside a C++ class?',
        options: ['public', 'protected', 'private', 'friend'],
        correctIndex: 2,
        explanation: 'In C++, class members default to private, whereas struct members default to public.',
      },
    ],
    practicePrompts: [
      { id: 'pp-cls-1', question: 'Add a perimeter() method returning 2*(width + height) to Rectangle.', hint: 'Place perimeter() inside the public section.', solution: 'int perimeter() { return 2 * (width + height); }' },
    ],
    revisionNotes: [
      'class members default to private.',
      'Always end a class declaration with };.',
    ],
  }),

  makeOopTopic({
    id: 'oop-class-objects',
    moduleNumber: 1,
    title: 'Class Objects',
    shortTitle: 'Class Objects',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['Instantiation', 'Multiple Independent Objects', 'Memory Separation', 'Stack Allocation'],
    learningObjectives: [
      'Instantiate single and multiple objects from a class blueprint.',
      'Verify that modifying one object does not overwrite sibling objects.',
      'Understand how member functions are shared across objects while data is duplicated per object.',
    ],
    whatIsIt:
      'An object is a concrete runtime instance of a class holding its own independent copy of non-static data members in memory.',
    definition:
      'Instantiation allocates a block of memory for an object (e.g., `Car c1, c2;`), giving each object separate addresses for its instance fields while sharing compiled code for member functions.',
    whyNeedIt:
      'A program needs multiple independent entities (e.g., 50 students or 2 cars) whose attributes change independently without colliding.',
    detailedExplanation: [
      'When `Car c1, c2;` is declared on the stack, c1 occupies one memory block (e.g. 0x1000) and c2 occupies a distinct block (e.g. 0x1010).',
      'Mutating c1.speed only modifies memory at 0x1000, leaving c2.speed untouched.',
      'Member function machine instructions reside once in the read-only text segment and receive the caller object via the hidden `this` pointer.',
    ],
    syntax: `ClassName obj1, obj2;
obj1.setSpeed(60);
obj2.setSpeed(90);`,
    workingPrinciple: [
      'Stack or heap allocates sizeof(Class) bytes per object.',
      'Method calls bind implicitly to the invoking object address.',
    ],
    realWorldAnalogy:
      'One car factory blueprint produces thousands of individual cars—repainting Car #1 red does not change Car #2’s blue paint.',
    diagramNote: 'class Car blueprint -> c1 @ 0x1000 (speed=60) and c2 @ 0x1010 (speed=90).',
    algorithmSteps: [
      'Define class blueprint once.',
      'Instantiate two objects c1 and c2.',
      'Set distinct state on c1 and c2.',
      'Print both states to confirm isolation.',
    ],
    cppCode: `#include <iostream>
using namespace std;

class Car {
public:
    int id = 0;
    int speed = 0;
};

int main() {
    Car c1, c2;
    c1.id = 1; c1.speed = 60;
    c2.id = 2; c2.speed = 90;
    cout << "c1.speed=" << c1.speed << ", c2.speed=" << c2.speed << endl;
    return 0;
}`,
    cppInputOutput: { input: 'c1.speed=60, c2.speed=90', output: 'c1.speed=60, c2.speed=90' },
    codeExplanations: [
      { statement: 'Car c1, c2;', detail: 'Allocates two independent Car instances in stack memory.' },
      { statement: 'c1.speed = 60;', detail: 'Writes strictly inside c1’s memory slot.' },
    ],
    dryRun: {
      sampleInput: 'c1(60), c2(90)',
      steps: [
        { step: '1', variables: 'c1.speed=60', state: 'Set c1', note: 'Writes 60 into c1' },
        { step: '2', variables: 'c2.speed=90', state: 'Set c2', note: 'Writes 90 into c2; c1 remains 60' },
      ],
      finalOutput: 'c1.speed=60, c2.speed=90',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Stack object creation is constant-time.' },
    spaceComplexity: { auxiliary: 'O(k * sizeof(Car))', explanation: 'Grows linearly with number k of instantiated objects.' },
    commonMistakes: [
      'Expecting two objects of the same class to automatically share non-static data.',
      'Writing `Car c1();` intending default instantiation—which C++ parses as a function declaration ("most vexing parse").',
    ],
    interviewQuestions: [
      { question: 'Do two objects duplicate member function code in RAM?', answer: 'No! Member functions exist once in the code segment; only non-static data is duplicated per object.' },
    ],
    mcq: [
      {
        id: 'mcq-obj-1',
        question: 'If class Student has two int fields, how many bytes do 3 Student objects reserve for their fields (ignoring padding)?',
        options: ['8 bytes total', '16 bytes total', '24 bytes total', '0 bytes'],
        correctIndex: 2,
        explanation: 'Each object owns its own 2 * 4 = 8 bytes, so 3 objects allocate 24 bytes.',
      },
    ],
    practicePrompts: [
      { id: 'pp-obj-1', question: 'Why is sizeof(EmptyClass) equal to 1 byte in C++ instead of 0?', hint: 'Think about distinct addresses for two objects in an array EmptyClass arr[2].', solution: 'Every distinct object must have a unique memory address (&a[0] != &a[1]).' },
    ],
    revisionNotes: [
      'Objects own separate non-static fields; member functions are shared.',
      'Avoid `ClassName obj();` — write `ClassName obj;` or `ClassName obj{};`.',
    ],
  }),

  makeOopTopic({
    id: 'oop-accessing-members',
    moduleNumber: 1,
    title: 'Accessing Class Members',
    shortTitle: 'Accessing Class Members',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['public / private / protected', 'Dot Operator (.)', 'Arrow Operator (->)', 'Getters & Setters'],
    learningObjectives: [
      'Differentiate public, private, and protected visibility zones.',
      'Access members using dot (.) on objects and arrow (->) on object pointers.',
      'Design safe getters and setters that validate incoming data.',
    ],
    whatIsIt:
      'Access specifiers (`public`, `private`, `protected`) control where class members can be read or modified, while member access operators `.` and `->` invoke members on objects or pointers.',
    definition:
      '`public` is accessible everywhere, `private` is accessible only inside the same class (and friends), and `protected` is accessible inside the class plus derived subclasses.',
    whyNeedIt:
      'Exposing invariants unchecked lets callers put objects into invalid states (like negative age or negative bank balance). Controlled member access prevents bugs at compile time.',
    detailedExplanation: [
      'Use `obj.member` when working with a value or reference variable (`Account&`).',
      'Use `ptr->member` (shorthand for `(*ptr).member`) when accessing through a pointer (`Account*`).',
      'Getters (usually marked `const`) read values without modifying state; setters validate before updating private fields.',
    ],
    syntax: `class Account {
private:   int pin;
protected: int tier;
public:    int getTier() const { return tier; }
};
acc.getTier();
ptr->getTier();`,
    workingPrinciple: [
      'Access visibility checks occur strictly during compilation with zero runtime performance cost.',
      'Member access translates directly into base-address + fixed byte offset.',
    ],
    realWorldAnalogy:
      'Think of a hospital chart: patients see their public discharge summary (public), attending doctors update protected clinical notes, and private pharmacy codes stay internal.',
    diagramNote: 'Public gate opens to main(); Private gate blocked outside class; Protected gate accessible to subclasses.',
    algorithmSteps: [
      'Mark raw fields private.',
      'Write validated setter methods returning bool or clamping bad values.',
      'Write const getter methods to expose read-only copies.',
    ],
    cppCode: `#include <iostream>
using namespace std;

class Student {
private:
    int age = 18;
public:
    bool setAge(int a) {
        if (a < 5 || a > 100) return false;
        age = a;
        return true;
    }
    int getAge() const { return age; }
};

int main() {
    Student s;
    s.setAge(21);
    Student* p = &s;
    cout << "Via dot: " << s.getAge() << ", Via arrow: " << p->getAge() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'setAge(21)', output: 'Via dot: 21, Via arrow: 21' },
    codeExplanations: [
      { statement: 's.getAge()', detail: 'Dot operator accesses member directly on object variable s.' },
      { statement: 'p->getAge()', detail: 'Arrow operator dereferences object pointer p cleanly.' },
    ],
    dryRun: {
      sampleInput: 'setAge(21)',
      steps: [
        { step: '1', variables: 'age=18', state: 'Default', note: 'Initial private state' },
        { step: '2', variables: 'a=21, valid=true', state: 'Mutated', note: 'age updated to 21' },
        { step: '3', variables: 's.getAge()=21, p->getAge()=21', state: 'Read', note: 'Both operators resolve to same object' },
      ],
      finalOutput: 'Via dot: 21, Via arrow: 21',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Access checks happen at compile time.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Access specifiers occupy zero extra memory.' },
    commonMistakes: [
      'Using `.` on a pointer (`p.getAge()`) instead of `->`.',
      'Forgetting `const` on getter functions, preventing their use on `const` references.',
    ],
    interviewQuestions: [
      { question: 'Does private access add any runtime overhead?', answer: 'Zero runtime overhead—visibility rules are verified strictly at compile time.' },
    ],
    mcq: [
      {
        id: 'mcq-acc-1',
        question: 'Which operator accesses a member through an object pointer `Student* ptr`?',
        options: ['.', '::', '->', '&'],
        correctIndex: 2,
        explanation: '`ptr->member` is equivalent to `(*ptr).member`.',
      },
    ],
    practicePrompts: [
      { id: 'pp-acc-1', question: 'Test what happens if setAge(-5) is called on Student above.', hint: 'Check the guard condition in setAge.', solution: 'It returns false and preserves the valid previous age (18).' },
    ],
    revisionNotes: [
      'private = class only; protected = class + derived; public = everywhere.',
      '`.` for objects/references; `->` for pointers.',
    ],
  }),

  makeOopTopic({
    id: 'oop-struct-union-enum-class',
    moduleNumber: 1,
    title: 'Differences between Structures, Unions, Enumerations and Classes',
    shortTitle: 'Struct, Union, Enum & Class',
    difficulty: 'Beginner',
    estimatedMinutes: 25,
    visualizerKind: 'dp',
    subtopics: ['struct vs class', 'union Shared Memory', 'enum / enum class', 'Memory Alignment'],
    learningObjectives: [
      'Compare default visibility and inheritance rules of struct vs class.',
      'Explain why union members share the same base memory address.',
      'Use enum and scoped enum class for symbolic constants.',
    ],
    whatIsIt:
      'C++ provides four aggregate/symbolic user-defined types: `struct` (public-default record), `class` (private-default OOP type), `union` (memory-overlapping variant), and `enum` (named integer constants).',
    definition:
      '`struct` and `class` allocate separate memory for every field (differing only in default public vs private access); `union` overlays all fields in a single shared memory region sized to its largest field; `enum` defines named integral constants.',
    whyNeedIt:
      'Choosing the right construct avoids wasting RAM in embedded buffers (`union`), communicates intent (`struct` for passive data vs `class` for invariants), and replaces magic numbers (`enum`).',
    detailedExplanation: [
      'In C++, a `struct` can technically have constructors and methods just like a `class`, except members and base inheritance default to `public` instead of `private`.',
      'A `union` occupies `max(sizeof(member))` bytes (aligned), so writing to one member overwrites the bytes of the others.',
      'Traditional `enum` leaks constants into the enclosing scope, while modern `enum class Color { Red, Green };` scopes names strongly and prevents accidental int conversion.',
    ],
    syntax: `struct Point { int x, y; };           // default public
union Data   { int i; double d; };    // shared 8 bytes
enum Status  { OK = 0, ERR = 1 };
enum class Role : int { User, Admin }; // strongly typed`,
    workingPrinciple: [
      'struct/class assign consecutive aligned byte offsets per member.',
      'union places every member at offset 0x0000.',
      'enum substitutes integral constants directly at compile time.',
    ],
    realWorldAnalogy:
      'A `struct` is a compartmentalized lunchbox holding rice, curry, and salad simultaneously; a `union` is one multi-purpose bowl holding only one dish at a time.',
    diagramNote: 'Separate offset slots for struct (16B) vs single overlapped offset 0 slot for union (8B).',
    algorithmSteps: [
      'Allocate struct with separate fields.',
      'Allocate union sized to largest member (8B double).',
      'Observe active union value overwriting earlier bytes.',
      'Map readable labels via enum.',
    ],
    cppCode: `#include <iostream>
using namespace std;

struct Point { int x; int y; };
union Packet { int i; double d; };
enum Color { RED = 0, GREEN = 1, BLUE = 2 };

int main() {
    Point pt{3, 4};
    Packet pk;
    pk.i = 42;
    Color c = GREEN;
    cout << "Point=(" << pt.x << "," << pt.y << ") | Packet.i=" << pk.i << " | Color=" << c << endl;
    return 0;
}`,
    cppInputOutput: { input: 'pt=(3,4), pk.i=42, c=GREEN', output: 'Point=(3,4) | Packet.i=42 | Color=1' },
    codeExplanations: [
      { statement: 'union Packet { int i; double d; };', detail: 'Allocates 8 bytes shared between i and d.' },
      { statement: 'enum Color { RED = 0, GREEN = 1, BLUE = 2 };', detail: 'Maps symbolic color labels cleanly to integers.' },
    ],
    dryRun: {
      sampleInput: 'Point{3,4}, Packet{42}, GREEN',
      steps: [
        { step: '1', variables: 'pt.x=3, pt.y=4', state: 'Struct Ready', note: 'x and y sit at distinct offsets' },
        { step: '2', variables: 'pk.i=42', state: 'Union Active', note: 'Shared buffer currently stores int 42' },
        { step: '3', variables: 'c=1', state: 'Enum Mapped', note: 'GREEN evaluates to 1' },
      ],
      finalOutput: 'Point=(3,4) | Packet.i=42 | Color=1',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Direct compile-time offset resolution.' },
    spaceComplexity: { auxiliary: 'union saves RAM', explanation: 'Union size equals max(members) rather than sum(members).' },
    commonMistakes: [
      'Reading a union member other than the one most recently written (causes reinterpretation bugs).',
      'Assuming C++ structs cannot contain functions (they can, unlike C structs!).',
    ],
    interviewQuestions: [
      { question: 'What is the ONLY technical difference between struct and class in C++?', answer: 'Default access specifier for members and default inheritance visibility: public for struct, private for class.' },
    ],
    mcq: [
      {
        id: 'mcq-sue-1',
        question: 'For `union Mix { char c; int i; double d; };` (1B, 4B, 8B), what is sizeof(Mix)?',
        options: ['13 bytes', '8 bytes', '4 bytes', '1 byte'],
        correctIndex: 1,
        explanation: 'A union reserves memory equal to its largest member (8 bytes for double).',
      },
    ],
    practicePrompts: [
      { id: 'pp-sue-1', question: 'Refactor `enum Color` above into modern `enum class Color`.', hint: 'Add `class` after `enum` and qualify with `Color::GREEN`.', solution: 'enum class Color { RED, GREEN, BLUE };' },
    ],
    revisionNotes: [
      'struct = public default; class = private default.',
      'union shares offset 0 across all members; sizeof = max member.',
    ],
  }),

  makeOopTopic({
    id: 'oop-inline-member-functions',
    moduleNumber: 1,
    title: 'Inline and Non-inline Member Functions',
    shortTitle: 'Inline vs Out-of-Line Methods',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['Implicitly Inline Methods', 'Scope Resolution ::', 'Header vs .cpp Split', 'Call Overhead'],
    learningObjectives: [
      'Define methods inside a class (implicitly inline) vs outside using `ClassName::method`.',
      'Explain why large multi-file C++ projects separate declarations (.h) from implementations (.cpp).',
    ],
    whatIsIt:
      'In C++, member functions defined directly inside the class body are implicitly treated as inline hints, whereas non-inline member functions are declared inside the class and defined outside using the scope resolution operator `::`.',
    definition:
      'Scope resolution `ReturnType ClassName::MethodName(params) { ... }` associates an out-of-line function body with its owning class scope.',
    whyNeedIt:
      'Defining huge methods directly inside headers bloats compile times and machine code size; separating short inline getters from non-inline implementations keeps classes readable and fast.',
    detailedExplanation: [
      'Any method implemented inside `{ ... }` of a class is implicitly marked `inline`.',
      'Using `inline` outside the class is also legal, requesting the compiler to expand tiny functions directly at the call site.',
      'Note that `inline` is an optimization hint to the compiler (and linker ODR helper), not a forced command for large loops or recursion.',
    ],
    syntax: `class Circle {
    double r;
public:
    double getRadius() const { return r; } // implicitly inline
    double area() const;                   // prototype
};
double Circle::area() const { return 3.14 * r * r; } // non-inline`,
    workingPrinciple: [
      'Inline candidate methods may have their body substituted directly at call sites.',
      'Out-of-line methods via `::` are compiled once into object code and jumped to via call instruction.',
    ],
    realWorldAnalogy:
      'Think of a quick sticky-note tip right next to a step (inline) versus keeping detailed technical manuals in a separate binder referenced by index number (`::`).',
    diagramNote: 'Class Circle interface -> inline tiny getter + non-inline `Circle::area()` definition.',
    algorithmSteps: [
      'Write simple 1-line getter inside class.',
      'Declare larger method prototype inside class.',
      'Define body outside class with `Circle::`.',
    ],
    cppCode: `#include <iostream>
using namespace std;

class Circle {
private:
    double r;
public:
    Circle(double radius) : r(radius) {}
    double getR() const { return r; } // Implicitly inline
    double area() const;              // Out-of-line prototype
};

double Circle::area() const {
    return 3.14 * r * r;
}

int main() {
    Circle c(5);
    cout << "r=" << c.getR() << ", area=" << c.area() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'radius=5', output: 'r=5, area=78.5' },
    codeExplanations: [
      { statement: 'double getR() const { return r; }', detail: 'Defined inside class -> implicitly inline.' },
      { statement: 'double Circle::area() const', detail: 'Non-inline definition outside class using `Circle::` scope.' },
    ],
    dryRun: {
      sampleInput: 'Circle c(5)',
      steps: [
        { step: '1', variables: 'c.r=5', state: 'Constructed', note: 'Radius stored in Circle c' },
        { step: '2', variables: 'c.getR()=5', state: 'Inline Call', note: 'Returns 5 without call overhead' },
        { step: '3', variables: 'c.area()=78.5', state: 'Scoped Call', note: 'Executes Circle::area() -> 78.5' },
      ],
      finalOutput: 'r=5, area=78.5',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Inlining eliminates tiny call frame setup overhead.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'No extra object memory; excessive inlining increases binary text size.' },
    commonMistakes: [
      'Forgetting `ClassName::` when defining an out-of-line method, creating an unrelated free global function instead.',
    ],
    interviewQuestions: [
      { question: 'Is defining a function inside a class equivalent to using the inline keyword?', answer: 'Yes, functions defined inside a class body are implicitly marked inline by the C++ standard.' },
    ],
    mcq: [
      {
        id: 'mcq-inl-m-1',
        question: 'Which operator connects an out-of-line member function definition to its class?',
        options: ['->', '.', '::', ':'],
        correctIndex: 2,
        explanation: 'The scope resolution operator `::` (`ClassName::fnName`) defines members outside the class body.',
      },
    ],
    practicePrompts: [
      { id: 'pp-inl-m-1', question: 'Add an out-of-line `circumference()` method to Circle.', hint: 'Return `2 * 3.14 * r` outside the class.', solution: 'double Circle::circumference() const { return 2 * 3.14 * r; }' },
    ],
    revisionNotes: [
      'Inside class definition = implicitly inline.',
      'Outside class definition requires `ClassName::`.',
    ],
  }),

  makeOopTopic({
    id: 'oop-static-members',
    moduleNumber: 1,
    title: 'Static Data Members and Static Member Functions',
    shortTitle: 'Static Members & Methods',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    subtopics: ['Class-Level Shared State', 'Static Definition Rule', 'No this Pointer', 'Factory / Counter Patterns'],
    learningObjectives: [
      'Share state across all instances of a class via `static` data members.',
      'Invoke `static` member functions using `ClassName::fn()` without needing an object.',
      'Explain why static member functions cannot access non-static fields or `this`.',
    ],
    whatIsIt:
      '`static` data members belong to the class as a whole rather than any individual object, and `static` member functions operate solely on class-level state without an object instance.',
    definition:
      'A single shared static variable exists in static program storage for the entire lifetime of the application; static member functions have no implicit `this` pointer.',
    whyNeedIt:
      'When you need to count total created objects, share configuration constants, or provide class-level utilities (`Math::max`), duplicating data inside every instance wastes memory and risks inconsistency.',
    detailedExplanation: [
      'Non-static fields exist per object; `static int count` exists ONCE in static storage even if 0 or 1,000 objects exist.',
      'Pre-C++17 requires defining non-inline static data members outside the class (`int Widget::count = 0;`). C++17 added `inline static int count = 0;`.',
      'Because static functions can be called via `Widget::getCount()` with NO object, they have no `this` pointer and cannot directly read non-static instance members.',
    ],
    syntax: `class Widget {
    static int count;
public:
    Widget() { count++; }
    static int getCount() { return count; } // no 'this' pointer
};
int Widget::count = 0;`,
    workingPrinciple: [
      'Compiler allocates a single global-lifetime slot for `Widget::count` before `main()` starts.',
      'Each constructor call increments the exact same memory address.',
    ],
    realWorldAnalogy:
      'Instance fields are each student’s individual exam score; a static field is the single classroom whiteboard tally tracking total students enrolled.',
    diagramNote: 'Static Segment [Counter::count = 2] shared via dashed links from Object a & Object b.',
    algorithmSteps: [
      'Declare `static int count;` inside class.',
      'Define and initialize `int Counter::count = 0;` outside class.',
      'Increment `count` on construction.',
      'Read via `Counter::getCount()`.',
    ],
    cppCode: `#include <iostream>
using namespace std;

class Counter {
    static int count;
public:
    Counter() { count++; }
    static int getCount() { return count; }
};
int Counter::count = 0;

int main() {
    Counter a, b;
    cout << "Total Objects = " << Counter::getCount() << endl;
    return 0;
}`,
    cppInputOutput: { input: '2 objects created', output: 'Total Objects = 2' },
    codeExplanations: [
      { statement: 'int Counter::count = 0;', detail: 'Allocates storage and initializes static class variable once.' },
      { statement: 'Counter::getCount()', detail: 'Called directly on the class without needing an instance.' },
    ],
    dryRun: {
      sampleInput: 'Counter a, b;',
      steps: [
        { step: '1', variables: 'Counter::count=0', state: 'Program Start', note: 'Initialized once before main' },
        { step: '2', variables: 'Counter::count=1', state: 'Created a', note: 'Constructor increments shared count' },
        { step: '3', variables: 'Counter::count=2', state: 'Created b', note: 'Both a and b observe count = 2' },
      ],
      finalOutput: 'Total Objects = 2',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Static slots resolve to a fixed address.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Only 1 copy exists regardless of object count.' },
    commonMistakes: [
      'Forgetting the out-of-class storage definition `int Counter::count = 0;` (causes undefined reference linker error).',
      'Trying to access a non-static member or `this` inside a `static` function.',
    ],
    interviewQuestions: [
      { question: 'Why can static member functions not be declared virtual or const?', answer: 'Both virtual dispatch and const qualification apply to an object’s `this` pointer, which static functions do not have.' },
    ],
    mcq: [
      {
        id: 'mcq-stat-1',
        question: 'Which keyword/pointer is unavailable inside a static member function?',
        options: ['return', 'this', '::', 'new'],
        correctIndex: 1,
        explanation: 'Static functions are invoked on the class rather than an object, so there is no `this` pointer.',
      },
    ],
    practicePrompts: [
      { id: 'pp-stat-1', question: 'Decrement `count` inside a destructor `~Counter()` and verify live count drops after scope exit.', hint: 'Add `~Counter() { count--; }`.', solution: 'Creating a temporary Counter inside `{ Counter tmp; }` increments then decrements count cleanly.' },
    ],
    revisionNotes: [
      'Static data belongs to the class (one shared copy).',
      'Static methods have NO `this` pointer and cannot touch instance fields.',
    ],
  }),

  makeOopTopic({
    id: 'oop-procedural-vs-oop',
    moduleNumber: 1,
    title: 'Differences between Procedural and Object-Oriented Programming Paradigms',
    shortTitle: 'Procedural vs OOP',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['Top-Down vs Bottom-Up', 'Global Data Risk vs Encapsulation', 'Overloading & Inheritance'],
    learningObjectives: [
      'Compare Procedural Programming (C) against OOP (C++) across data security, structure, and scalability.',
      'Choose appropriately between procedural helpers and OOP domain models.',
    ],
    whatIsIt:
      'Procedural Programming (POP) splits a task into sequential functions operating on open data, whereas Object-Oriented Programming (OOP) models interacting objects that protect internal state.',
    definition:
      'POP follows a top-down algorithm-first decomposition (functions call functions on shared data); OOP follows bottom-up entity-first decomposition (objects encapsulate state and expose polymorphic interfaces).',
    whyNeedIt:
      'Understanding why POP struggles at scale helps students design cleaner OOP systems rather than writing C code disguised inside a single `class Solution` wrapper.',
    detailedExplanation: [
      'Security: POP lacks strict access specifiers (`private`), allowing any function to corrupt global state; OOP isolates mutations.',
      'Extensibility: Adding a new shape or payment type in POP forces modifying switch/if chains everywhere; OOP uses inheritance & polymorphism cleanly.',
      'Performance & Simplicity: Small linear utilities or embedded drivers remain clean procedurally, which is why C++ deliberately supports BOTH.',
    ],
    syntax: `// POP: processOrder(orderData);
// OOP: order.process();`,
    workingPrinciple: [
      'POP maps problem -> steps -> functions.',
      'OOP maps problem -> objects -> responsibilities + collaborations.',
    ],
    realWorldAnalogy:
      'Procedural is one big workshop with loose tools anyone can move; OOP is dedicated toolkits where each mechanic safeguards their own calibrated instruments.',
    diagramNote: 'Side-by-side comparison: Loose Global State + Functions vs Encapsulated Class Instances.',
    algorithmSteps: [
      'Inspect procedural free function mutating raw struct directly.',
      'Refactor into encapsulated Account class.',
      'Verify invalid negative deposit is safely rejected in OOP version.',
    ],
    cppCode: `#include <iostream>
using namespace std;

// Procedural style
void rawAdd(int& bal, int delta) { bal += delta; }

// OOP style
class SafeAccount {
    int bal = 500;
public:
    void deposit(int delta) { if (delta > 0) bal += delta; }
    int balance() const { return bal; }
};

int main() {
    int procBal = 500;
    rawAdd(procBal, -999); // Procedural allows accidental corruption!
    SafeAccount oopAcc;
    oopAcc.deposit(-999);  // OOP guard rejects invalid amount
    cout << "POP=" << procBal << ", OOP=" << oopAcc.balance() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Attempt -999 deposit', output: 'POP=-499, OOP=500' },
    codeExplanations: [
      { statement: 'rawAdd(procBal, -999);', detail: 'No invariant check protects procBal from becoming negative.' },
      { statement: 'oopAcc.deposit(-999);', detail: 'Object enforces business rule internally, keeping state valid (500).' },
    ],
    dryRun: {
      sampleInput: 'deposit -999',
      steps: [
        { step: '1', variables: 'procBal=-499', state: 'Corrupted', note: 'Procedural helper adds -999 blindly' },
        { step: '2', variables: 'oopAcc.bal=500', state: 'Protected', note: 'SafeAccount ignores negative deposit' },
      ],
      finalOutput: 'POP=-499, OOP=500',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Same constant-time execution.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Encapsulation compiles down to identical struct layout.' },
    commonMistakes: [
      'Believing OOP is always slower than POP—non-virtual C++ methods compile to zero-overhead machine instructions.',
    ],
    interviewQuestions: [
      { question: 'How does decomposition differ between POP and OOP?', answer: 'POP uses top-down functional decomposition; OOP uses bottom-up object modeling.' },
    ],
    mcq: [
      {
        id: 'mcq-pop-1',
        question: 'Which paradigm emphasizes "who owns the data and what invariants protect it" over global function lists?',
        options: ['Procedural', 'Assembly', 'Object-Oriented', 'Batch'],
        correctIndex: 2,
        explanation: 'OOP centers on encapsulating state + invariants inside domain objects.',
      },
    ],
    practicePrompts: [
      { id: 'pp-pop-1', question: 'Convert a procedural `withdraw(int& bal, int amt)` into a safe class method.', hint: 'Reject withdrawal if `amt <= 0 || amt > bal`.', solution: 'bool withdraw(int amt) { if (amt > 0 && amt <= bal) { bal -= amt; return true; } return false; }' },
    ],
    revisionNotes: [
      'POP: top-down, function-centric, less data protection.',
      'OOP: bottom-up, object-centric, supports encapsulation/inheritance/polymorphism.',
    ],
  }),
];
