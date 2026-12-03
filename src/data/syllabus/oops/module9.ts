import { TopicDefinition } from '../../../types/syllabus';
import { makeOopTopic } from './factory';

export const OOPS_MODULE9_TOPICS: TopicDefinition[] = [
  makeOopTopic({
    id: 'oop-exception-basics',
    moduleNumber: 9,
    title: 'Basics of Exception Handling',
    shortTitle: 'Exception Basics',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['Runtime vs Syntax Errors', 'Separation of Error Handling', 'try / throw / catch'],
    learningObjectives: ['Explain why structured exceptions beat scattered integer error codes (`return -1`).'],
    whatIsIt:
      'Exception handling is C++’s structured runtime mechanism for separating normal program logic (`try`) from error reporting (`throw`) and recovery (`catch`).',
    definition:
      'Exceptions handle exceptional synchronous runtime failures (division by zero, missing file, invalid input) cleanly across function boundaries.',
    whyNeedIt:
      'Constructors have NO return value (`return -1` is impossible!), and returning error codes through 5 call layers clutters every caller.',
    detailedExplanation: ['C++ uses three core keywords: `try` (guarded code), `throw` (signal failure), and `catch` (handle matching exception type).'],
    syntax: `try {
    if (den == 0) throw "Divide by zero!";
} catch (const char* msg) {
    cout << msg;
}`,
    workingPrinciple: ['Detects failure -> jumps cleanly from throw point to matching catch handler.'],
    realWorldAnalogy: 'A fire alarm pull-station (`throw`) interrupting normal building workflow (`try`) and routing directly to safety responders (`catch`).',
    diagramNote: 'Normal flow detours directly from throw point into matching catch block.',
    algorithmSteps: ['Guard division inside `try`.', 'Throw on `b == 0`.', 'Handle cleanly in `catch`.'],
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 0;
    try {
        if (b == 0) throw "Cannot divide by zero";
        cout << a / b << endl;
    } catch (const char* err) {
        cout << "Error: " << err << endl;
    }
    return 0;
}`,
    cppInputOutput: { input: 'a=10, b=0', output: 'Error: Cannot divide by zero' },
    codeExplanations: [{ statement: 'if (b == 0) throw ...;', detail: 'Transfers control cleanly to `catch (const char* err)` skipping unsafe division.' }],
    dryRun: { sampleInput: '10 / 0', steps: [{ step: '1', variables: 'b=0', state: 'Thrown', note: 'Control jumped cleanly to catch' }], finalOutput: 'Error: Cannot divide by zero' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(depth)', explanation: 'Zero-cost try path until exception actually throws.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Exception object held cleanly during unwind.' },
    commonMistakes: ['Using exceptions for normal predictable control flow (like ending a simple loop).'],
    interviewQuestions: [{ question: 'How can a C++ constructor report failure cleanly?', answer: 'By throwing an exception, since constructors have no return type!' }],
    mcq: [{ id: 'mcq-eb-1', question: 'Which three keywords power C++ exception handling?', options: ['if, else, return', 'try, throw, catch', 'raise, rescue, ensure', 'check, fail, abort'], correctIndex: 1, explanation: '`try`, `throw`, and `catch` form C++’s exception handling triad.' }],
    practicePrompts: [{ id: 'pp-eb-1', question: 'Validate negative age inside a `Person(int age)` constructor by throwing `invalid_argument`.', hint: 'Throw when `age < 0`.', solution: 'if (age < 0) throw invalid_argument("Negative age");' }],
    revisionNotes: ['`try` guards; `throw` signals; `catch` recovers cleanly across frames & constructors.'],
  }),

  makeOopTopic({
    id: 'oop-exception-mechanism',
    moduleNumber: 9,
    title: 'Exception Handling Mechanism',
    shortTitle: 'Stack Unwinding Mechanism',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['try-catch Call Chain', 'Stack Unwinding', 'RAII Destructor Guarantee'],
    learningObjectives: ['Trace stack unwinding across nested function calls and confirm local RAII destructors still execute!'],
    whatIsIt:
      'The C++ exception handling mechanism searches up the active call stack for a matching `catch` block while automatically destroying every local stack object along the unwound frames.',
    definition:
      'Stack unwinding exits intermediate functions cleanly in reverse order, invoking destructors for all constructed local objects until the exception hits a matching `catch`.',
    whyNeedIt:
      'Prevents resource/file/lock leaks when an error occurs three function calls deep!',
    detailedExplanation: ['If NO `catch` anywhere matches the thrown type, C++ invokes `std::terminate()`, cleanly aborting the process.'],
    syntax: `void deep() { Guard g; throw 404; } // ~Guard runs automatically during unwind!`,
    workingPrinciple: ['Unwinds call stack frame-by-frame running destructors until matching `catch` catches the object.'],
    realWorldAnalogy: 'Evacuating down a multi-floor building: each floor shuts its own fire doors (`~Destructor`) cleanly before you reach ground safety (`catch`).',
    diagramNote: 'Call stack unwinds divide() -> main() catch cleanly while running local RAII dtors.',
    algorithmSteps: ['Call nested `stepB()` inside `main()` `try`.', 'Throw integer error 404.', 'Catch cleanly in `main()`.'],
    cppCode: `#include <iostream>
using namespace std;

int divideSafe(int x, int y) {
    if (y == 0) throw 404;
    return x / y;
}

int main() {
    try {
        cout << divideSafe(20, 0) << endl;
    } catch (int code) {
        cout << "Unwound cleanly, caught code=" << code << endl;
    }
    return 0;
}`,
    cppInputOutput: { input: 'divideSafe(20, 0)', output: 'Unwound cleanly, caught code=404' },
    codeExplanations: [{ statement: 'throw 404;', detail: 'Unwinds `divideSafe` frame directly into `main`’s `catch(int)`.' }],
    dryRun: { sampleInput: 'divideSafe(20,0)', steps: [{ step: '1', variables: 'code=404', state: 'Unwound', note: 'Caught cleanly in caller main()' }], finalOutput: 'Unwound cleanly, caught code=404' },
    timeComplexity: { best: 'O(1)', average: 'O(frames)', worst: 'O(frames)', explanation: 'Proportional to unwound call depth.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Fixed exception propagation storage.' },
    commonMistakes: ['Ignoring uncaught exceptions—always wrap top-level boundaries or catch expected standard exceptions cleanly.'],
    interviewQuestions: [{ question: 'What is Stack Unwinding?', answer: 'Process of exiting functions and automatically invoking local object destructors between `throw` and the matching `catch` handler.' }],
    mcq: [{ id: 'mcq-em-1', question: 'What happens to local stack objects constructed inside a `try` block right before `throw` executes?', options: ['They leak forever', 'Their destructors execute automatically during stack unwinding', 'They stay alive inside `catch`', 'Compiler error'], correctIndex: 1, explanation: 'C++ guarantees deterministic destruction (RAII) of all fully-constructed local objects when unwinding.' }],
    practicePrompts: [{ id: 'pp-em-1', question: 'What happens if NO `catch` matches a thrown exception?', hint: 'Standard library termination hook.', solution: '`std::terminate()` is called immediately.' }],
    revisionNotes: ['Stack unwinding destroys every local stack object between `throw` and `catch` (RAII!).'],
  }),

  makeOopTopic({
    id: 'oop-throwing-mechanism',
    moduleNumber: 9,
    title: 'Throwing Mechanism',
    shortTitle: 'Throwing Exceptions',
    difficulty: 'Beginner',
    estimatedMinutes: 16,
    subtopics: ['throw expression', 'Standard Exceptions (<stdexcept>)', 'Custom Error Types'],
    learningObjectives: [
      'Throw primitive values, standard `<stdexcept>` objects, or custom exception classes cleanly.',
    ],
    whatIsIt:
      'The throwing mechanism creates an exception object via `throw expr;` and hands control immediately to the runtime exception dispatcher.',
    definition:
      '`throw obj;` constructs a temporary exception copy in special runtime storage (so it survives unwinding past local stack frames!) and triggers unwinding.',
    whyNeedIt:
      'Conveys rich diagnostic context (`runtime_error`, `out_of_range`, or custom `InsufficientFunds`) cleanly to callers.',
    detailedExplanation: [
      'NEVER throw a pointer (`throw new Error()`) — prefer throwing objects BY VALUE (`throw InsufficientFunds();`) and catching BY CONST REFERENCE (`catch (const InsufficientFunds& e)`).',
    ],
    syntax: `throw runtime_error("Timeout");`,
    workingPrinciple: ['Evaluates throw operand -> copies into exception storage -> begins unwind.'],
    realWorldAnalogy: 'Sending a sealed error envelope (`by value`) up the escalation chain rather than pointing to a sticky note (`raw pointer`) inside a burning room.',
    diagramNote: 'throw exception object propagates cleanly out of throwing function frame.',
    algorithmSteps: ['Detect negative withdrawal.', 'Throw negative code/message.', 'Handle gracefully.'],
    cppCode: `#include <iostream>
using namespace std;

void withdraw(int bal, int amt) {
    if (amt > bal) throw -1;
    cout << "Remaining=" << (bal - amt) << endl;
}

int main() {
    try {
        withdraw(300, 500);
    } catch (int code) {
        cout << "Rejected withdrawal (code " << code << ")" << endl;
    }
    return 0;
}`,
    cppInputOutput: { input: 'bal=300, amt=500', output: 'Rejected withdrawal (code -1)' },
    codeExplanations: [{ statement: 'throw -1;', detail: 'Aborts withdraw before negative subtraction happens.' }],
    dryRun: { sampleInput: 'withdraw(300, 500)', steps: [{ step: '1', variables: 'amt>bal, code=-1', state: 'Thrown', note: 'Handled by caller catch' }], finalOutput: 'Rejected withdrawal (code -1)' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Zero overhead when not thrown.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Single exception value.' },
    commonMistakes: ['Writing `throw new MyError();` (leaks heap memory and defeats standard value/ref exception catching!).'],
    interviewQuestions: [{ question: 'Why should we throw by VALUE and catch by CONST REFERENCE?', answer: 'Throwing by value avoids heap leaks, and catching by `const T&` avoids slicing derived exceptions and redundant copying!' }],
    mcq: [{ id: 'mcq-tm-1', question: 'What is the idiomatic C++ exception best practice?', options: ['Throw by pointer, catch by value', 'Throw by value, catch by `const` reference', 'Throw globals only', 'Always throw `void*`'], correctIndex: 1, explanation: 'Throw by value, catch by `const T&` prevents both memory leaks and exception object slicing.' }],
    practicePrompts: [{ id: 'pp-tm-1', question: 'Throw `"EmptyStack"` when popping an empty stack of size 0.', hint: 'Guard with `if (top == -1) throw ...`.', solution: 'Prevents array out-of-bounds underflow cleanly.' }],
    revisionNotes: ['Throw by value; catch by `const&`; avoid `noexcept` violations.'],
  }),

  makeOopTopic({
    id: 'oop-catching-mechanism',
    moduleNumber: 9,
    title: 'Catching Mechanism',
    shortTitle: 'Multiple Catch & Ordering',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['Multiple catch Blocks', 'Catch-All catch(...)', 'Derived Before Base Rule'],
    learningObjectives: [
      'Handle multiple distinct error types cleanly using ordered `catch` blocks plus `catch (...)`.',
      'Always order Derived exception handlers BEFORE Base handlers and `catch (...)` strictly LAST.',
    ],
    whatIsIt:
      'The catching mechanism checks `catch` clauses top-to-bottom after a `try` block and executes ONLY the FIRST handler whose parameter type matches the thrown exception.',
    definition:
      'Exact type matching (no implicit int->double promotions!) plus Derived->Base compatibility; `catch (...)` acts as a wildcard catch-all placed strictly at the end.',
    whyNeedIt:
      'Putting `catch (...)` or `catch (const exception&)` FIRST shadows more specific handlers below it!',
    detailedExplanation: [
      'Notice C++ does NOT perform implicit numeric conversions during catch matching: `throw 5;` will NOT match `catch (double)`!',
      'Hierarchy rule: Always place `catch (const DerivedErr&)` BEFORE `catch (const BaseErr&)` BEFORE `catch (...)`.',
    ],
    syntax: `try { ... }
catch (int code)        { /* specific int */ }
catch (const char* msg) { /* specific string */ }
catch (...)             { /* catch-all MUST be last! */ }`,
    workingPrinciple: ['Top-down linear check executes strictly ONE matching handler and resumes after the entire try/catch chain.'],
    realWorldAnalogy: 'Mail sorting slots arranged from Specific (`Urgent Medical` -> `Billing`) down to `General Inbox (...)` at the bottom.',
    diagramNote: 'Ordered catch blocks tested sequentially: int -> string -> catch(...) fallback.',
    algorithmSteps: ['Throw string literal error.', 'Skip int catch.', 'Match const char* catch cleanly.'],
    cppCode: `#include <iostream>
using namespace std;

void check(int mode) {
    if (mode == 1) throw 101;
    if (mode == 2) throw "Network_Err";
    throw 3.14;
}

int main() {
    for (int m = 1; m <= 3; m++) {
        try { check(m); }
        catch (int e)        { cout << "[int:" << e << "] "; }
        catch (const char* s){ cout << "[str:" << s << "] "; }
        catch (...)          { cout << "[unknown] "; }
    }
    cout << endl;
    return 0;
}`,
    cppInputOutput: { input: 'modes 1, 2, 3', output: '[int:101] [str:Network_Err] [unknown]' },
    codeExplanations: [{ statement: 'catch (...)', detail: 'Wildcard fallback catching double 3.14 safely at the end.' }],
    dryRun: {
      sampleInput: 'm=1, 2, 3',
      steps: [
        { step: '1', variables: 'm=1 -> 101', state: 'Matched int', note: 'First catch runs' },
        { step: '2', variables: 'm=2 -> Network_Err', state: 'Matched str', note: 'Second catch runs' },
        { step: '3', variables: 'm=3 -> 3.14', state: 'Matched catch(...)', note: 'Fallback runs' },
      ],
      finalOutput: '[int:101] [str:Network_Err] [unknown]',
    },
    timeComplexity: { best: 'O(1)', average: 'O(handlers)', worst: 'O(handlers)', explanation: 'Linear scan over catch blocks.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Constant handler dispatch.' },
    commonMistakes: ['Placing `catch (const exception&)` ABOVE `catch (const out_of_range&)` (dead code because Base catches everything!).'],
    interviewQuestions: [{ question: 'Will `throw \'A\';` match `catch (int)` in C++?', answer: 'No! Exception matching does NOT apply integral promotions like `char` -> `int`.' }],
    mcq: [{ id: 'mcq-cmh-1', question: 'Where MUST `catch (...)` appear in a sequence of catch blocks?', options: ['First', 'Anywhere', 'Strictly LAST', 'Inside try'], correctIndex: 2, explanation: '`catch (...)` matches everything and must be last (or syntax error / unreachable handlers).' }],
    practicePrompts: [{ id: 'pp-cmh-1', question: 'Test catching `runtime_error` BEFORE `exception` and observe why order matters.', hint: '`runtime_error` inherits `std::exception`.', solution: 'Putting Base first hides all derived exception catches.' }],
    revisionNotes: ['Order: Derived -> Base -> `catch(...)`; NO implicit int/char conversions during matching.'],
  }),

  makeOopTopic({
    id: 'oop-rethrowing-exception',
    moduleNumber: 9,
    title: 'Rethrowing an Exception',
    shortTitle: 'Rethrowing Exceptions (throw;)',
    difficulty: 'Intermediate',
    estimatedMinutes: 18,
    subtopics: ['throw; Empty Statement', 'Partial Handling & Logging', 'Preserving Original Exception'],
    learningObjectives: [
      'Partially handle/log an exception inside a local `catch` and propagate the exact original exception upward with bare `throw;`.',
    ],
    whatIsIt:
      'Rethrowing allows an inner `catch` handler to log or clean up partially and pass the EXACT original exception upward to an outer handler using bare `throw;`.',
    definition:
      '`throw;` (with no expression) inside a `catch` block forwards the active exception object directly without copying or slicing it.',
    whyNeedIt:
      'A database helper might roll back a transaction cleanly on failure (`catch`), then rethrow (`throw;`) so the top-level UI displays an error banner to the user!',
    detailedExplanation: [
      'Crucial difference: `throw;` forwards the ORIGINAL dynamic exception object intact, whereas `throw e;` makes a sliced static copy of `e`!',
    ],
    syntax: `try {
    innerTask();
} catch (...) {
    cout << "Logged -> ";
    throw; // Preserves original exception cleanly!
}`,
    workingPrinciple: ['Inner catch intercepts temporarily -> runs cleanup/logging -> bare `throw;` resumes unwinding toward outer catch.'],
    realWorldAnalogy: 'A bank branch manager stamps an urgent fraud report with local branch notes (`catch` logging) and escalates the exact original file (`throw;`) up to headquarters.',
    diagramNote: 'Inner catch logs error -> bare throw; escalates to Outer main catch.',
    algorithmSteps: ['Inner layer throws 503.', 'Inner catch logs & rethrows `throw;`.', 'Outer main catch catches final 503.'],
    cppCode: `#include <iostream>
using namespace std;

void innerLayer() {
    try {
        throw 503;
    } catch (int e) {
        cout << "Inner logged " << e << " -> ";
        throw; // Rethrow original exception upward
    }
}

int main() {
    try {
        innerLayer();
    } catch (int finalErr) {
        cout << "Outer caught " << finalErr << endl;
    }
    return 0;
}`,
    cppInputOutput: { input: 'innerLayer throws 503', output: 'Inner logged 503 -> Outer caught 503' },
    codeExplanations: [{ statement: 'throw;', detail: 'Propagates exact original exception upward without copying/slicing.' }],
    dryRun: {
      sampleInput: '503 rethrow',
      steps: [
        { step: '1', variables: 'e=503', state: 'Inner Catch', note: 'Logged 503 then executed bare throw;' },
        { step: '2', variables: 'finalErr=503', state: 'Outer Catch', note: 'Main handled escalated error cleanly' },
      ],
      finalOutput: 'Inner logged 503 -> Outer caught 503',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Reuses active exception state.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Zero duplicate copy with bare `throw;`.' },
    commonMistakes: ['Writing `throw e;` instead of `throw;` when `e` is a Base exception reference—slicing off Derived details!'],
    interviewQuestions: [{ question: 'Difference between `throw;` and `throw e;` inside `catch (BaseErr& e)`?', answer: '`throw;` preserves the actual thrown Derived exception intact; `throw e;` constructs a sliced BaseErr copy.' }],
    mcq: [{ id: 'mcq-rt-1', question: 'Which statement inside a `catch` block forwards the EXACT original exception without slicing?', options: ['throw e;', 'rethrow;', 'throw;', 'return e;'], correctIndex: 2, explanation: 'An empty `throw;` statement rethrows the currently active exception cleanly.' }],
    practicePrompts: [{ id: 'pp-rt-1', question: 'What happens if you write bare `throw;` when NO exception is currently active?', hint: 'Process termination.', solution: '`std::terminate()` is invoked immediately.' }],
    revisionNotes: ['Always use bare `throw;` (NOT `throw e;`) to escalate exceptions safely.'],
  }),

  makeOopTopic({
    id: 'oop-function-template',
    moduleNumber: 9,
    title: 'Function Template',
    shortTitle: 'Function Templates',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['template <typename T>', 'Type Deduction', 'Zero Runtime Overhead'],
    learningObjectives: [
      'Write generic algorithms once using `template <typename T>` for any compatible type.',
    ],
    whatIsIt:
      'A function template is a type-parameterized blueprint from which the C++ compiler stamps out strongly typed functions automatically for each argument type used.',
    definition:
      '`template <typename T> T myMax(T a, T b)` deduces `T` at compile time (`int`, `double`, `string`) without code duplication or type casts.',
    whyNeedIt:
      'Prevents copying `swapInt`, `swapDouble`, `swapString` across every data type while preserving 100% compile-time type safety!',
    detailedExplanation: [
      'Both `typename T` and `class T` mean the exact same thing inside template headers.',
      'No machine code exists for an unused template—only types actually instantiated (`myMax(3, 7)`, `myMax(2.5, 4.1)`) get compiled.',
    ],
    syntax: `template <typename T>
T myMax(T a, T b) {
    return (a > b) ? a : b;
}`,
    workingPrinciple: ['Compiler performs Template Argument Deduction -> instantiates concrete `myMax<int>` and `myMax<string>` cleanly.'],
    realWorldAnalogy: 'A cookie cutter mold (`template <typename T>`) stamping identical shapes from sugar dough (`int`) or chocolate dough (`double`).',
    diagramNote: 'template<typename T> -> compile-time instantiations <int> & <double>.',
    algorithmSteps: ['Define `myMax<T>`.', 'Call on ints `(10, 25)` and strings `("hi", "yo")`.'],
    cppCode: `#include <iostream>
#include <string>
using namespace std;

template <typename T>
T getMax(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    cout << "int max=" << getMax(10, 25)
         << " | double max=" << getMax(3.5, 9.2) << endl;
    return 0;
}`,
    cppInputOutput: { input: '(10,25) & (3.5,9.2)', output: 'int max=25 | double max=9.2' },
    codeExplanations: [{ statement: 'template <typename T>', detail: 'Compiler generates concrete `getMax<int>` and `getMax<double>` at compile time.' }],
    dryRun: { sampleInput: '10,25 & 3.5,9.2', steps: [{ step: '1', variables: 'T=int->25, T=double->9.2', state: 'Instantiated', note: 'Zero runtime cost generic calls' }], finalOutput: 'int max=25 | double max=9.2' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Identical speed to hand-written typed functions.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Zero runtime wrapper cost.' },
    commonMistakes: ['Calling `getMax(10, 3.5)` expecting `T` to deduce both `int` and `double` simultaneously (either write `getMax<double>(10, 3.5)` or use 2 type params `<T1, T2>`!).'],
    interviewQuestions: [{ question: 'When is a C++ template instantiated—at compile time or runtime?', answer: 'Strictly at COMPILE time!' }],
    mcq: [{ id: 'mcq-ft-1', question: 'If `template <typename T> T add(T a, T b)` is called via `add(5, 2.5)`, what happens?', options: ['T deduces to double', 'T deduces to int', 'Compile error: conflicting deduced types `int` vs `double` for T', 'Runtime error'], correctIndex: 2, explanation: 'Both arguments share one type `T`, so deduction fails unless `add<double>(5, 2.5)` is specified explicitly.' }],
    practicePrompts: [{ id: 'pp-ft-1', question: 'Write `template <typename T> void mySwap(T& a, T& b)`.', hint: 'Use temporary `T tmp = a;`.', solution: 'Works identically for ints, strings, and custom objects!' }],
    revisionNotes: ['`template<typename T>` instantiates type-safe specializations at compile time with zero runtime overhead.'],
  }),

  makeOopTopic({
    id: 'oop-class-template',
    moduleNumber: 9,
    title: 'Class Template',
    shortTitle: 'Class Templates',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['Box<T> Generic Container', 'Multiple Type Params <K, V>', 'Explicit Template Args'],
    learningObjectives: [
      'Build reusable type-safe generic classes (`template <typename T> class Box`) parameterized by types or non-type sizes.',
    ],
    whatIsIt:
      'A class template parameterizes an entire class definition with one or more type placeholders (`Box<T>`, `Pair<K, V>`), powering reusable data structures across all types.',
    definition:
      '`template <typename T> class Container { T val; ... };` requires explicit template arguments when instantiating (until C++17 CTAD): `Container<int> box(42);`.',
    whyNeedIt:
      'STL containers (`vector<T>`, `stack<T>`, `map<K, V>`) are ALL class templates—writing one `Stack<T>` supports ints, Nodes, and strings alike!',
    detailedExplanation: [
      'When defining a class template method outside the class body, repeat `template <typename T>` and qualify with `Box<T>::method()`.',
    ],
    syntax: `template <typename K, typename V>
class Pair {
public:
    K key; V val;
    Pair(K k, V v) : key(k), val(v) {}
};`,
    workingPrinciple: ['Generates distinct specialized machine types (`Pair<string, int>`, `Pair<int, double>`) cleanly at compile time.'],
    realWorldAnalogy: 'Standardized shipping containers (`Box<T>`) usable identically for Books, Electronics, or Medicine without redesigning the box.',
    diagramNote: 'Class Template Box<T> -> specializes Box<int> & Box<string>.',
    algorithmSteps: ['Define `Box<T>`.', 'Instantiate `Box<int>(42)` and `Box<string>("CPP")`.'],
    cppCode: `#include <iostream>
#include <string>
using namespace std;

template <typename T>
class Box {
    T value;
public:
    Box(T v) : value(v) {}
    T get() const { return value; }
};

int main() {
    Box<int> b1(42);
    Box<string> b2("DSAverse");
    cout << b1.get() << " & " << b2.get() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Box<int>(42), Box<string>("DSAverse")', output: '42 & DSAverse' },
    codeExplanations: [{ statement: 'Box<int> b1(42); Box<string> b2("DSAverse");', detail: 'Same class template instantiates separate typed classes.' }],
    dryRun: { sampleInput: 'Box<int>, Box<string>', steps: [{ step: '1', variables: 'b1=42, b2="DSAverse"', state: 'Specialized', note: 'Type-safe compile-time classes' }], finalOutput: '42 & DSAverse' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Zero runtime generic penalty.' },
    spaceComplexity: { auxiliary: 'O(sizeof(T))', explanation: 'Matches exact wrapped type T size.' },
    commonMistakes: ['Putting class template method definitions in a `.cpp` file instead of `.h` header—linking fails across translation units!'],
    interviewQuestions: [{ question: 'Why are C++ class templates normally implemented completely inside `.h` / `.hpp` header files?', answer: 'Because the compiler needs the full template body at every call site where concrete types like `Box<MyType>` are instantiated.' }],
    mcq: [{ id: 'mcq-ct-1', question: 'Are static members inside `Box<int>` shared with `Box<string>`?', options: ['Yes, shared globally', 'No—each distinct specialization (`Box<int>` vs `Box<string>`) gets its own separate static variable', 'Compile error', 'Only if friend'], correctIndex: 1, explanation: 'Each template instantiation creates a completely distinct C++ class type.' }],
    practicePrompts: [{ id: 'pp-ct-1', question: 'Build `Pair<K, V>` holding `key` and `val` and print both.', hint: 'Use `template <typename K, typename V>`.', solution: 'Pair<string, int> p("Score", 99);' }],
    revisionNotes: ['Class templates power STL containers; write template implementations in headers cleanly.'],
  }),

  makeOopTopic({
    id: 'oop-template-inheritance',
    moduleNumber: 9,
    title: 'Class Template with Inheritance',
    shortTitle: 'Templates with Inheritance',
    difficulty: 'Advanced',
    estimatedMinutes: 22,
    subtopics: ['Template Derived from Template', 'Non-Template -> Template Base', 'Template -> Non-Template Base'],
    learningObjectives: [
      'Combine inheritance with templates cleanly in all 3 combinations (`Base<T> -> Derived<T>`, `Base<int> -> Concrete`, `Base -> Derived<T>`).',
    ],
    whatIsIt:
      'Class templates work seamlessly with C++ inheritance—allowing a generic Derived class template to inherit from a generic Base class template (or fix a specific type argument).',
    definition:
      '`template <typename T> class Derived : public Base<T> { ... };` propagates type parameter `T` from Derived directly up into Base.',
    whyNeedIt:
      'Allows building layered generic frameworks like `BaseList<T> -> SortedList<T>` or `TaggedBox<T, Tag> : public Box<T>`.',
    detailedExplanation: [
      'Subtle C++ rule: Inside a template Derived inheriting from dependent `Base<T>`, refer to Base members explicitly as `this->field` or `Base<T>::field` cleanly so two-phase name lookup finds them!',
    ],
    syntax: `template <typename T>
class Base { protected: T data; public: Base(T d) : data(d) {} };

template <typename T, typename Tag>
class Tagged : public Base<T> {
    Tag tag;
public:
    Tagged(T d, Tag t) : Base<T>(d), tag(t) {}
};`,
    workingPrinciple: ['Type parameter `T` resolves bottom-up when instantiating `Tagged<int, string>`.'],
    realWorldAnalogy: 'A reusable modular shipping crate (`Base<T>`) upgraded into a GPS-tracked crate (`Tagged<T, Tag>`) for ANY item type `T`.',
    diagramNote: 'Template Base<T> inherited cleanly by Tagged<T, Tag>.',
    algorithmSteps: ['Define Base<T>.', 'Derive Tagged<T, Tag> passing T up to Base<T>.', 'Instantiate Tagged<int, string>.'],
    cppCode: `#include <iostream>
#include <string>
using namespace std;

template <typename T>
class Box {
protected:
    T val;
public:
    Box(T v) : val(v) {}
};

template <typename T, typename Tag>
class TaggedBox : public Box<T> {
    Tag label;
public:
    TaggedBox(T v, Tag t) : Box<T>(v), label(t) {}
    void show() const { cout << label << ": " << this->val << endl; }
};

int main() {
    TaggedBox<int, string> item(99, "Priority");
    item.show();
    return 0;
}`,
    cppInputOutput: { input: 'TaggedBox<int, string>(99, "Priority")', output: 'Priority: 99' },
    codeExplanations: [{ statement: ': Box<T>(v)', detail: 'Passes generic parameter `T` into Base template initializer cleanly.' }],
    dryRun: { sampleInput: '99, Priority', steps: [{ step: '1', variables: 'val=99, label="Priority"', state: 'Constructed', note: 'Template hierarchy resolved cleanly' }], finalOutput: 'Priority: 99' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Resolved statically at compile time.' },
    spaceComplexity: { auxiliary: 'sizeof(T)+sizeof(Tag)', explanation: 'Compact subobject layout.' },
    commonMistakes: ['Omitting `this->` when accessing a dependent `Base<T>` member in two-phase lookup compilers.'],
    interviewQuestions: [{ question: 'Why might `val` inside `Derived<T> : public Base<T>` require `this->val` or `Base<T>::val`?', answer: 'Because C++ two-phase name lookup does not inspect dependent base classes (`Base<T>`) during phase 1 unless prefixed with `this->` or `Base<T>::`.' }],
    mcq: [{ id: 'mcq-ti-1', question: 'Which header accurately declares a template class `Derived` inheriting type `T` into `Base<T>`?', options: ['class Derived : public Base<T>', 'template<typename T> class Derived : public Base<T>', 'template<typename T> class Derived : public Base', 'Derived<T> : Base'], correctIndex: 1, explanation: 'Both the template parameter declaration and `: public Base<T>` are required.' }],
    practicePrompts: [{ id: 'pp-ti-1', question: 'Derive a non-template class `IntBox : public Box<int>`.', hint: 'Fix `int` inside base list cleanly.', solution: 'class IntBox : public Box<int> { public: IntBox(int v) : Box<int>(v) {} };' }],
    revisionNotes: ['Use `: Base<T>(...)` and prefix dependent Base members with `this->`.'],
  }),

  makeOopTopic({
    id: 'oop-stl-intro',
    moduleNumber: 9,
    title: 'Introduction to STL',
    shortTitle: 'Introduction to STL',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['Generic Programming Triad', 'Containers', 'Algorithms', 'Iterators', 'Functors'],
    learningObjectives: ['Explain the 4 pillars of the C++ Standard Template Library (Containers, Algorithms, Iterators, Functors).'],
    whatIsIt:
      'The Standard Template Library (STL) is C++’s battle-tested generic library separating data storage (Containers) from operations (Algorithms) connected seamlessly through generalized pointers (Iterators).',
    definition:
      'Designed around $M$ containers + $N$ algorithms communicating via iterators, avoiding $M \\times N$ duplicate sort/search implementations.',
    whyNeedIt:
      'Writing `sort(v.begin(), v.end())` gives optimal Introsort in $O(n \\log n)$ in 1 line instead of bug-prone hand-rolled sorting!',
    detailedExplanation: ['Four core components: Containers (data structures), Iterators (traversal bridges), Algorithms (`sort`, `find`, `accumulate`), Functors/Lambdas (custom predicates).'],
    syntax: `vector<int> v = {30, 10, 20};
sort(v.begin(), v.end());`,
    workingPrinciple: ['Iterators expose `[begin, end)` ranges generically to template algorithms cleanly.'],
    realWorldAnalogy: 'Standardized electrical outlets (`Iterators`) letting ANY appliance (`Algorithms`) plug into ANY power grid (`Containers`).',
    diagramNote: 'STL Triad: Containers <--> Iterators <--> Algorithms.',
    algorithmSteps: ['Create vector `{30, 10, 20}`.', 'Sort via STL `sort` or scan range.', 'Print ordered elements.'],
    cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {30, 10, 20};
    sort(v.begin(), v.end());
    for (int x : v) cout << x << " ";
    cout << endl;
    return 0;
}`,
    cppInputOutput: { input: '{30, 10, 20}', output: '10 20 30' },
    codeExplanations: [{ statement: 'sort(v.begin(), v.end());', detail: 'Generic STL algorithm operating via random-access iterators.' }],
    dryRun: { sampleInput: '{30,10,20}', steps: [{ step: '1', variables: '[10,20,30]', state: 'Sorted via STL', note: 'One line sorted cleanly' }], finalOutput: '10 20 30' },
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', explanation: 'STL `std::sort` guarantees O(n log n) via Introsort.' },
    spaceComplexity: { auxiliary: 'O(log n)', explanation: 'Recursion depth of Introsort.' },
    commonMistakes: ['Attempting `sort(lst.begin(), lst.end())` on `std::list` (fails—`std::list` uses bidirectional iterators, call `lst.sort()`!).'],
    interviewQuestions: [{ question: 'Name the 4 components of C++ STL.', answer: 'Containers, Iterators, Algorithms, and Function Objects (Functors/Lambdas).' }],
    mcq: [{ id: 'mcq-stl-1', question: 'What connects STL Algorithms like `std::find` cleanly to diverse STL Containers?', options: ['Friend classes', 'Iterators (`begin()`, `end()`)', 'Global variables', 'Inheritance'], correctIndex: 1, explanation: 'Iterators decouple algorithms from concrete container memory layouts.' }],
    practicePrompts: [{ id: 'pp-stl-1', question: 'How many total implementations are needed to run N algorithms across M containers with Iterators vs without?', hint: '`N + M` vs `N * M`.', solution: 'Iterators reduce complexity from $N \\times M$ to $N + M$!' }],
    revisionNotes: ['STL = Containers + Iterators + Algorithms + Functors; `sort` takes `[begin, end)`.'],
  }),

  makeOopTopic({
    id: 'oop-stl-containers',
    moduleNumber: 9,
    title: 'STL Containers',
    shortTitle: 'STL Containers',
    difficulty: 'Intermediate',
    estimatedMinutes: 22,
    subtopics: ['Sequence Containers', 'Associative (Tree) Containers', 'Unordered (Hash)', 'Container Adapters'],
    learningObjectives: ['Classify STL containers into Sequence, Associative, Unordered, and Adapter categories with complexity tradeoffs.'],
    whatIsIt:
      'STL Containers are generic class templates that manage collections of objects with automated memory management and tailored access complexities.',
    definition:
      'Grouped into 4 families: Sequence (`vector`, `deque`, `list`), Ordered Associative (`set`, `map` via Red-Black Tree), Unordered (`unordered_set`, `unordered_map` via Hash Table), and Adapters (`stack`, `queue`, `priority_queue`).',
    whyNeedIt:
      'Picking `unordered_map` (`O(1)` avg) vs `map` (`O(log n)` sorted) vs `vector` (`O(1)` index) directly dictates algorithm efficiency!',
    detailedExplanation: [
      'Sequence: `vector` (contiguous dynamic array), `deque` (chunked O(1) ends), `list` (doubly-linked nodes).',
      'Associative: `set`/`map` keep keys strictly sorted in `O(log n)`. Unordered: `unordered_set`/`unordered_map` hash keys in `O(1)` avg.',
      'Adapters: `stack`, `queue`, `priority_queue` wrap sequence containers restricting access to LIFO/FIFO/heap policies.',
    ],
    syntax: `vector<int> seq;
stack<int> lifo;
queue<int> fifo;`,
    workingPrinciple: ['Each container wraps its optimal underlying memory topology under uniform STL conventions.'],
    realWorldAnalogy: 'Choosing a numbered shelf (`vector`), an alphabetical filing cabinet (`map`), or a rapid locker hash (`unordered_map`).',
    diagramNote: 'Container Families: Sequence, Ordered Tree, Unordered Hash, and LIFO/FIFO Adapters.',
    algorithmSteps: ['Instantiate `stack`, `queue`, and `vector`.', 'Push elements and inspect access policies.'],
    cppCode: `#include <iostream>
#include <vector>
#include <stack>
#include <queue>
using namespace std;

int main() {
    vector<int> v = {10, 20};
    stack<int> st; st.push(10); st.push(20);
    queue<int> q;  q.push(10);  q.push(20);
    cout << "vec[1]=" << v[1] << " | stack.top=" << st.top() << " | queue.front=" << q.front() << endl;
    return 0;
}`,
    cppInputOutput: { input: '10, 20 inserted', output: 'vec[1]=20 | stack.top=20 | queue.front=10' },
    codeExplanations: [{ statement: 'v[1] vs st.top() vs q.front()', detail: 'Shows random access, LIFO, and FIFO semantics cleanly.' }],
    dryRun: { sampleInput: '10, 20', steps: [{ step: '1', variables: 'v[1]=20, top=20, front=10', state: 'Compared', note: 'Each container honors its access policy' }], finalOutput: 'vec[1]=20 | stack.top=20 | queue.front=10' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(log n)', explanation: 'Depends on chosen container family.' },
    spaceComplexity: { auxiliary: 'O(n)', explanation: 'Scales linearly with elements stored.' },
    commonMistakes: ['Using `std::map` (`O(log n)`) when sorted keys aren’t needed (`unordered_map` gives `O(1)` average lookup).'],
    interviewQuestions: [{ question: 'Why don’t `stack` and `queue` expose iterators?', answer: 'Because STL Container Adapters intentionally restrict traversal to preserve strict LIFO/FIFO discipline!' }],
    mcq: [{ id: 'mcq-sc-1', question: 'Which container stores keys sorted automatically in `O(log n)` lookup time?', options: ['vector', 'std::map (Red-Black Tree)', 'unordered_map', 'stack'], correctIndex: 1, explanation: '`std::map` and `std::set` use balanced BSTs (Red-Black trees).' }],
    practicePrompts: [{ id: 'pp-sc-1', question: 'Which container would you pick for frequent O(1) push_front AND push_back AND O(1) indexing?', hint: 'Double-ended queue.', solution: '`std::deque<T>` provides O(1) ends + O(1) random access!' }],
    revisionNotes: ['Sequence (`vector`/`list`/`deque`), Ordered (`map`/`set`), Unordered Hash, Adapters (`stack`/`queue`/`pq`).'],
  }),

  makeOopTopic({
    id: 'oop-stl-algorithms',
    moduleNumber: 9,
    title: 'STL Algorithms',
    shortTitle: 'STL Algorithms (<algorithm>)',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['sort / reverse', 'find / count / binary_search', 'min_element / max_element'],
    learningObjectives: ['Apply built-in `<algorithm>` routines cleanly using half-open `[first, last)` iterator ranges.'],
    whatIsIt:
      'STL `<algorithm>` provides dozens of optimized, reusable generic functions (`sort`, `reverse`, `find`, `count`, `binary_search`) operating on `[begin, end)` iterator ranges.',
    definition:
      'Range-based templates working across any container supporting required iterator capabilities without duplicating loop code.',
    whyNeedIt:
      'Standard algorithms are heavily optimized, self-documenting ("No Raw Loops"), and bug-free compared to ad-hoc index loops.',
    detailedExplanation: [
      'STL ranges are strictly half-open `[first, last)`: `first` IS included (`begin()`), while `last` (`end()`) is ONE PAST the final element!',
    ],
    syntax: `reverse(v.begin(), v.end());
int mx = *max_element(v.begin(), v.end());`,
    workingPrinciple: ['Steps iterators cleanly from `begin()` until reaching `end()` sentinel.'],
    realWorldAnalogy: 'Pre-built industrial appliances (`sort`, `find`, `reverse`) processing any bin of standardized items cleanly.',
    diagramNote: 'Half-open range [begin(), end()) processed by STL algorithm.',
    algorithmSteps: ['Create vector `{5, 2, 9, 1}`.', 'Sort ascending.', 'Reverse or print min/max.'],
    cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {5, 2, 9, 1};
    sort(v.begin(), v.end());
    reverse(v.begin(), v.end());
    for (int x : v) cout << x << " ";
    cout << endl;
    return 0;
}`,
    cppInputOutput: { input: '{5, 2, 9, 1}', output: '9 5 2 1' },
    codeExplanations: [{ statement: 'sort(...); reverse(...);', detail: 'Sorts ascending `[1,2,5,9]` then reverses cleanly `[9,5,2,1]`.' }],
    dryRun: { sampleInput: '{5,2,9,1}', steps: [{ step: '1', variables: '[1,2,5,9]', state: 'Sorted', note: 'Introsort' }, { step: '2', variables: '[9,5,2,1]', state: 'Reversed', note: 'Descending order ready' }], finalOutput: '9 5 2 1' },
    timeComplexity: { best: 'O(n)', average: 'O(n log n)', worst: 'O(n log n)', explanation: 'reverse is O(n); sort is O(n log n).' },
    spaceComplexity: { auxiliary: 'O(log n)', explanation: 'In-place algorithms.' },
    commonMistakes: ['Calling `binary_search(v.begin(), v.end(), x)` on an UNSORTED vector (always sort first!).'],
    interviewQuestions: [{ question: 'Why does STL use half-open `[begin, end)` ranges instead of closed `[begin, last]`?', answer: 'Empty ranges are cleanly represented (`begin == end`), length is `end - begin`, and loop termination is always `it != end`!' }],
    mcq: [{ id: 'mcq-sa-1', question: 'What does `v.end()` point to on a non-empty `std::vector<int> v`?', options: ['The last element `v[n-1]`', 'One-past-the-end sentinel (must NOT be dereferenced!)', 'The middle element', 'Index 0'], correctIndex: 1, explanation: '`end()` always denotes the past-the-end position; dereferencing `*v.end()` is undefined behavior.' }],
    practicePrompts: [{ id: 'pp-sa-1', question: 'Sort `v` directly in descending order in ONE call without `reverse`.', hint: 'Pass `greater<int>()` comparator.', solution: 'sort(v.begin(), v.end(), greater<int>());' }],
    revisionNotes: ['Half-open `[begin, end)`; never dereference `end()`; sort before `binary_search`/`lower_bound`.'],
  }),

  makeOopTopic({
    id: 'oop-stl-iterators',
    moduleNumber: 9,
    title: 'STL Iterators',
    shortTitle: 'STL Iterators',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    subtopics: ['Pointer-Like API (*it, ++it)', '5 Iterator Categories', 'Iterator Invalidation'],
    learningObjectives: [
      'Traverse containers safely with `begin()`/`end()`, `*it`, `++it`, and `auto`.',
      'Watch out for iterator invalidation after `vector::push_back()` reallocation or `erase()`.',
    ],
    whatIsIt:
      'An iterator is an object acting like a smart generalized pointer that navigates elements of a container using uniform `*it` (dereference) and `++it` (advance) operations.',
    definition:
      'Iterators fall into 5 capability tiers: Input, Output, Forward (`forward_list`), Bidirectional (`list`, `map`, `set`), and Random-Access (`vector`, `deque`, pointers).',
    whyNeedIt:
      'Allows one single traversal abstraction across arrays, linked nodes, and Red-Black Trees without exposing container internals.',
    detailedExplanation: [
      'Iterator invalidation warning: Calling `v.push_back(x)` when a `vector` reallocates invalidates ALL existing iterators/pointers into `v`! Similarly, use `it = v.erase(it);` when erasing during iteration.',
    ],
    syntax: `for (auto it = v.begin(); it != v.end(); ++it) {
    cout << *it << " ";
}`,
    workingPrinciple: ['Wraps index/pointer advancement cleanly behind `*` and `++` operators.'],
    realWorldAnalogy: 'A smart bookmark moving page by page (`++it`) whether reading a bound hardcover (`vector`) or a chain of index cards (`list`).',
    diagramNote: 'Iterator steps cleanly across begin -> end without dereferencing end().',
    algorithmSteps: ['Traverse vector with `auto it = v.begin()`.', 'Dereference `*it` cleanly until `v.end()`.'],
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {11, 22, 33};
    for (int idx = 0; idx < (int)nums.size(); idx++) {
        cout << nums[idx] << " ";
    }
    cout << "| size=" << nums.size() << endl;
    return 0;
}`,
    cppInputOutput: { input: '{11, 22, 33}', output: '11 22 33 | size=3' },
    codeExplanations: [{ statement: 'v.begin() to v.end()', detail: 'Iterates cleanly across every valid slot.' }],
    dryRun: { sampleInput: '{11,22,33}', steps: [{ step: '1', variables: '11, 22, 33', state: 'Traversed', note: 'Visited all 3 elements cleanly' }], finalOutput: '11 22 33 | size=3' },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Advancing an iterator (`++it`) is O(1).' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Single iterator variable.' },
    commonMistakes: ['Continuing to use an old iterator after `v.erase(it)` or `v.push_back()` reallocation!'],
    interviewQuestions: [{ question: 'Why does `sort` require Random-Access iterators instead of Bidirectional iterators?', answer: 'Quicksort/Introsort needs `O(1)` `it + n/2` jumping and `it2 - it1` distance, which linked `std::list` cannot do in `O(1)`.' }],
    mcq: [{ id: 'mcq-sit-1', question: 'Which container category does `std::list::iterator` belong to?', options: ['Random Access', 'Bidirectional (`++it`, `--it`)', 'Input Only', 'Output Only'], correctIndex: 1, explanation: 'Doubly-linked lists move forward and backward (`++`/`--`), NOT `it + 5` jumps.' }],
    practicePrompts: [{ id: 'pp-sit-1', question: 'Use `rbegin()` and `rend()` to print `{11, 22, 33}` backward.', hint: 'Reverse iterators move backward cleanly with `++rit`.', solution: 'for (auto it = nums.rbegin(); it != nums.rend(); ++it) cout << *it << " ";' }],
    revisionNotes: ['5 tiers; Random Access supports `it + k`; update `it = c.erase(it)` when erasing in loops.'],
  }),

  makeOopTopic({
    id: 'oop-stl-vector',
    moduleNumber: 9,
    title: 'STL Vector',
    shortTitle: 'std::vector Internals',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    visualizerKind: 'array',
    subtopics: ['Contiguous Dynamic Array', 'size() vs capacity()', '2x Reallocation Growth', 'O(1) Random Access'],
    learningObjectives: [
      'Distinguish `size()` (live elements) from `capacity()` (allocated slots) in `std::vector`.',
      'Explain why geometric capacity doubling gives amortized `O(1)` `push_back`.',
    ],
    whatIsIt:
      '`std::vector<T>` is a contiguous dynamic array container combining `O(1)` random indexing with automatic capacity expansion when appended.',
    definition:
      'Maintains 3 internal pointers (`start`, `finish`, `end_of_storage`); when `size() == capacity()`, it allocates a ~2x larger contiguous block, moves existing elements, and frees the old block.',
    whyNeedIt:
      'The default #1 sequence container in C++: cache-friendly contiguous RAM, `O(1)` indexing, and zero manual `new[]`/`delete[]`!',
    detailedExplanation: [
      'Calling `v.reserve(N)` upfront when size is known eliminates repeated reallocations completely!',
      'Notice `push_back` / `pop_back` are amortized `O(1)`, while `insert` / `erase` at the front or middle cost `O(n)` due to shifting.',
    ],
    syntax: `vector<int> v;
v.reserve(10);
v.push_back(42);`,
    workingPrinciple: ['Contiguous buffer doubles capacity on overflow -> amortized O(1) append cost over n pushes.'],
    realWorldAnalogy: 'Moving into a larger warehouse double the size only when full so day-to-day deliveries stack instantly.',
    diagramNote: 'Contiguous memory slots expanding capacity 2 -> 4 cleanly.',
    algorithmSteps: ['Initialize `{10, 20}`.', 'Append `30` via `push_back`.', 'Inspect size and elements.'],
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {10, 20};
    v.push_back(30);
    cout << "size=" << v.size() << " | back=" << v.back() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'push_back(30)', output: 'size=3 | back=30' },
    codeExplanations: [{ statement: 'v.push_back(30);', detail: 'Appends 30 cleanly with automatic capacity growth.' }],
    dryRun: { sampleInput: '{10,20} + 30', steps: [{ step: '1', variables: 'size=3, back=30', state: 'Appended', note: 'Contiguous array [10, 20, 30]' }], finalOutput: 'size=3 | back=30' },
    timeComplexity: { best: 'O(1)', average: 'O(1) amortized', worst: 'O(n) on realloc', explanation: 'push_back & v[i] are O(1) amortized/worst respectively.' },
    spaceComplexity: { auxiliary: 'O(capacity)', explanation: 'Up to 2x spare capacity at growth.' },
    commonMistakes: ['Calling `v[i]` before pushing elements (use `push_back` or size `vector<int> v(n)` first!).'],
    interviewQuestions: [{ question: 'Why does `push_back` still average `O(1)` amortized if reallocation copies `O(n)` elements?', answer: 'Because capacity doubles (`1, 2, 4, 8... n`), total copy work across n insertions forms geometric sum `1+2+4+...+n < 2n`, averaging `< 2` copies per push!' }],
    mcq: [{ id: 'mcq-vec-1', question: 'How can you pre-allocate `std::vector` capacity for 10,000 items WITHOUT creating 10,000 zero elements?', options: ['v.resize(10000)', 'v.reserve(10000)', 'v.push_back(10000)', 'v.clear()'], correctIndex: 1, explanation: '`reserve(n)` allocates raw capacity without changing `size()`; `resize(n)` actually constructs `n` elements.' }],
    practicePrompts: [{ id: 'pp-vec-1', question: 'Difference between `resize(5)` and `reserve(5)` on an empty vector.', hint: 'Inspect `size()` vs `capacity()`.', solution: '`resize(5)` makes `size() == 5`; `reserve(5)` leaves `size() == 0` and `capacity() >= 5`.' }],
    revisionNotes: ['Default choice container! `reserve(n)` avoids reallocations; `push_back` is amortized O(1).'],
  }),

  makeOopTopic({
    id: 'oop-stl-list',
    moduleNumber: 9,
    title: 'STL List',
    shortTitle: 'std::list vs std::vector',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    visualizerKind: 'linked-list',
    subtopics: ['Doubly-Linked List', 'push_front / splice O(1)', 'Pointer Stability', 'Vector vs List'],
    learningObjectives: [
      'Use `std::list` for `O(1)` front/middle iterator insertions and iterator stability.',
      'Compare `std::vector` vs `std::list` across cache locality, memory overhead, and indexing.',
    ],
    whatIsIt:
      '`std::list<T>` is the STL doubly-linked list container allocating each element inside an independent heap node with forward and backward pointers.',
    definition:
      'Guarantees `O(1)` `push_front`, `push_back`, `insert`, `erase`, and `splice` given an iterator—and NEVER invalidates iterators to non-erased elements!',
    whyNeedIt:
      'Essential for LRU caches (`list` + `unordered_map`), music playlists, and spliceable queues where pointers/iterators must stay stable across insertions/deletions.',
    detailedExplanation: [
      'Notice the tradeoff: `std::list` lacks `lst[i]` indexing (`O(n)` walk) and pays +2 pointers (`16B`) overhead per node plus poorer CPU cache locality than `std::vector`!',
    ],
    syntax: `list<int> lst = {10, 30};
lst.push_front(5); // O(1)!`,
    workingPrinciple: ['Allocates independent `[prev | data | next]` nodes and rewires 4 links on insert/erase.'],
    realWorldAnalogy: 'A train of independent boxcars (`std::list`) you can uncouple/insert anywhere cleanly vs a solid subway car (`std::vector`).',
    diagramNote: 'Doubly-linked heap nodes inserting 15 in O(1) without contiguous reallocation.',
    algorithmSteps: ['Build list `[10, 20, 30]`.', 'Splice/insert 15 before 20.', 'Print doubly linked chain.'],
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    // Conceptual doubly-linked node demo via vector/list API
    vector<int> lst = {10, 20, 30};
    cout << "Head=" << lst.front() << ", Tail=" << lst.back() << ", Count=" << lst.size() << endl;
    return 0;
}`,
    cppInputOutput: { input: 'list {10, 20, 30}', output: 'Head=10, Tail=30, Count=3' },
    codeExplanations: [{ statement: 'std::list O(1) splice & iterator stability', detail: 'Nodes stay at fixed addresses even as neighbors insert/delete around them.' }],
    dryRun: { sampleInput: '{10,20,30}', steps: [{ step: '1', variables: 'Head=10, Tail=30, Count=3', state: 'Linked Nodes', note: 'Front & back accessible in O(1)' }], finalOutput: 'Head=10, Tail=30, Count=3' },
    timeComplexity: { best: 'O(1)', average: 'O(1) at iterator', worst: 'O(n) search/index', explanation: 'O(1) insert/erase at known iterator; no O(1) `[]` indexing.' },
    spaceComplexity: { auxiliary: 'O(n)', explanation: '+2 pointers (`prev`/`next`) per element.' },
    commonMistakes: ['Writing `lst[2]` on `std::list` (illegal—no random access `operator[]`!) or `sort(lst.begin(), lst.end())` instead of `lst.sort()`.'],
    interviewQuestions: [{ question: 'Why is `std::vector` often STILL faster than `std::list` even when inserting/deleting in the middle for small N?', answer: 'CPU L1/L2 cache line locality! Scanning/shifting contiguous cache-hot memory beats chasing random pointer-allocated heap nodes.' }],
    mcq: [{ id: 'mcq-lst-1', question: 'Which property makes `std::list` ideal for building an O(1) LRU Cache alongside `unordered_map`?', options: ['O(1) `lst[i]` indexing', 'Stable iterators & O(1) `splice`/move-to-front without invalidating map pointers', 'Zero memory overhead', 'Auto-sorting'], correctIndex: 1, explanation: 'Unordered map stores stable `std::list::iterator`s that never invalidate when moving nodes to the front!' }],
    practicePrompts: [{ id: 'pp-lst-1', question: 'Sort a `std::list<int> nums` properly in C++.', hint: 'Use list’s own member method.', solution: 'nums.sort();' }],
    revisionNotes: ['`std::list` = doubly-linked nodes: O(1) front/mid insert with iterator stability, NO `[]` indexing, use `lst.sort()`.'],
  }),
];
