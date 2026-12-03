import { TopicDefinition } from '../../../types/syllabus';
import { makeOopTopic } from './factory';

export const OOPS_MODULE2_TOPICS: TopicDefinition[] = [
  makeOopTopic({
    id: 'oop-default-arguments',
    moduleNumber: 2,
    title: 'Functions with Default Parameters / Arguments',
    shortTitle: 'Default Arguments',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['Trailing Parameter Rule', 'Call-Site Substitution', 'Overload Ambiguity Hazard'],
    learningObjectives: [
      'Declare functions with trailing default parameter values.',
      'Avoid the compile-time ambiguity between default parameters and overloaded functions.',
    ],
    whatIsIt:
      'Default arguments allow a C++ function caller to omit trailing parameters, automatically substituting predefined values specified in the function declaration.',
    definition:
      'A default argument `type param = defaultVal` supplies a fallback value from right to left whenever the caller omits that trailing argument.',
    whyNeedIt:
      'Eliminates writing repetitive wrapper functions when 90% of callers use standard parameter values (like 5% tax rate or base 10 logarithm).',
    detailedExplanation: [
      'Default values MUST appear strictly from right to left (trailing parameters only): `void f(int a, int b = 10)` is valid, while `void f(int a = 10, int b)` is illegal.',
      'Default arguments belong in the function prototype/declaration (not repeated in a separate definition).',
      'Combining `void log(int a)` with `void log(int a, int b = 0)` makes `log(5)` ambiguous!',
    ],
    syntax: `double power(double base, int exp = 2);
power(5);    // uses exp = 2 -> 25
power(2, 3); // overrides exp = 3 -> 8`,
    workingPrinciple: [
      'Compiler fills missing trailing arguments at the call site before generating the call instruction.',
    ],
    realWorldAnalogy:
      'Ordering coffee at a cafe: asking for "a latte" defaults to medium size with regular milk unless you explicitly override them.',
    diagramNote: 'Caller omits exp -> compiler substitutes exp=2 at call site cleanly.',
    algorithmSteps: [
      'Assign default value only to rightmost parameters.',
      'Invoke function first without optional argument.',
      'Invoke again overriding default.',
    ],
    cppCode: `#include <iostream>
using namespace std;

int power(int base, int exp = 2) {
    int ans = 1;
    for (int i = 0; i < exp; i++) ans *= base;
    return ans;
}

int main() {
    cout << "5^2 (default) = " << power(5) << endl;
    cout << "2^4 (custom)  = " << power(2, 4) << endl;
    return 0;
}`,
    cppInputOutput: { input: 'power(5), power(2,4)', output: '5^2 (default) = 25 | 2^4 (custom) = 16' },
    codeExplanations: [
      { statement: 'int power(int base, int exp = 2)', detail: 'Sets default exponent to 2 when omitted by caller.' },
      { statement: 'power(5)', detail: 'Compiler rewrites call as `power(5, 2)` automatically.' },
    ],
    dryRun: {
      sampleInput: 'power(5), power(2, 4)',
      steps: [
        { step: '1', variables: 'base=5, exp=2', state: 'Default Substituted', note: 'Computes 5*5 = 25' },
        { step: '2', variables: 'base=2, exp=4', state: 'Overridden', note: 'Computes 2^4 = 16' },
      ],
      finalOutput: '5^2 (default) = 25 | 2^4 (custom) = 16',
    },
    timeComplexity: { best: 'O(exp)', average: 'O(exp)', worst: 'O(exp)', explanation: 'Zero overhead over passing arguments manually.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Fixed stack frame size.' },
    commonMistakes: [
      'Putting a default argument before a non-default parameter (`void f(int a = 1, int b)`).',
      'Creating ambiguous overload sets alongside default arguments.',
    ],
    interviewQuestions: [
      { question: 'Why must default arguments always be trailing?', answer: 'Positional arguments fill left-to-right; omitting a middle parameter would be grammatically ambiguous.' },
    ],
    mcq: [
      {
        id: 'mcq-def-1',
        question: 'Which prototype is VALID in C++?',
        options: ['void f(int a = 1, int b);', 'void f(int a = 1, int b, int c = 3);', 'void f(int a, int b = 2, int c = 3);', 'void f(int a = 1, char* s);'],
        correctIndex: 2,
        explanation: 'All default parameters must be grouped continuously on the right end.',
      },
    ],
    practicePrompts: [
      { id: 'pp-def-1', question: 'Write `double simpleInterest(double p, double r = 5.0, int t = 1)`.', hint: 'Multiply `(p * r * t) / 100.0`.', solution: 'Calling simpleInterest(1000) returns 50.0.' },
    ],
    revisionNotes: [
      'Default args apply strictly right-to-left.',
      'Resolved at compile time by inserting values at the call site.',
    ],
  }),

  makeOopTopic({
    id: 'oop-inline-functions',
    moduleNumber: 2,
    title: 'Inline Functions',
    shortTitle: 'Inline Functions',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['inline Keyword', 'Macro #define Comparison', 'Compiler Inlining Heuristic'],
    learningObjectives: [
      'Explain how `inline` suggests substituting function bodies at call sites.',
      'Contrast type-safe `inline` functions against unsafe C `#define` macros.',
    ],
    whatIsIt:
      'An `inline` function requests the C++ compiler to expand the function’s code directly at every call site, eliminating stack-frame push/pop overhead for small functions.',
    definition:
      'Declared with the `inline` specifier, an inline function offers type checking like a regular function while requesting compile-time call substitution.',
    whyNeedIt:
      'C `#define SQ(x) x*x` macros evaluate arguments twice (`SQ(i++)` triggers bugs!) and ignore scopes/types. `inline int sq(int x)` gives both speed and safety.',
    detailedExplanation: [
      'Calling a tiny function inside a million-iteration loop pays register save/jump/return overhead unless inlined.',
      '`inline` is only a hint: compilers may refuse to inline recursive functions, huge loops, or virtual calls via base pointers.',
      'In modern C++, `inline` also permits defining a function identically across multiple translation units (header files).',
    ],
    syntax: `inline int square(int x) { return x * x; }`,
    workingPrinciple: [
      'At compile time, `int y = square(k + 1);` evaluates `(k + 1)` once and expands `(temp * temp)` inline.',
    ],
    realWorldAnalogy:
      'Reading a short definition directly in the margin instead of flipping back and forth to an appendix at the end of a textbook.',
    diagramNote: 'Call site expands inline body cleanly without extra call-stack frame.',
    algorithmSteps: [
      'Mark tiny pure function with `inline`.',
      'Pass expression `a++` safely (evaluated only once!).',
    ],
    cppCode: `#include <iostream>
using namespace std;

inline int cube(int x) {
    return x * x * x;
}

int main() {
    int n = 3;
    cout << "cube(" << n << ") = " << cube(n) << endl;
    return 0;
}`,
    cppInputOutput: { input: 'n=3', output: 'cube(3) = 27' },
    codeExplanations: [
      { statement: 'inline int cube(int x)', detail: 'Safe typed function requesting direct call-site expansion.' },
    ],
    dryRun: {
      sampleInput: 'n=3',
      steps: [
        { step: '1', variables: 'x=3', state: 'Evaluated Once', note: 'Evaluates argument n safely' },
        { step: '2', variables: '3*3*3=27', state: 'Inlined Result', note: 'Produces 27 cleanly' },
      ],
      finalOutput: 'cube(3) = 27',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Removes function call branch overhead.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Saves call-stack frame bytes; slight code size increase if called widely.' },
    commonMistakes: [
      'Believing `inline` guarantees 100% inlining for recursive or huge functions.',
      'Using `#define SQUARE(x) x * x` instead of inline functions.',
    ],
    interviewQuestions: [
      { question: 'Why are inline functions safer than C preprocessor macros?', answer: 'Inline functions obey C++ type checking, scoping, and evaluate arguments exactly once.' },
    ],
    mcq: [
      {
        id: 'mcq-inlf-1',
        question: 'If `#define SQ(x) ((x)*(x))` receives `i++`, how many times does `i` increment?',
        options: ['Zero', 'Once', 'Twice', 'Compile Error'],
        correctIndex: 2,
        explanation: 'Macro text substitution expands `((i++)*(i++))`, causing dangerous double evaluation—unlike an inline function.',
      },
    ],
    practicePrompts: [
      { id: 'pp-inlf-1', question: 'Write `inline int maxOfTwo(int a, int b)`.', hint: 'Use ternary operator `(a > b) ? a : b`.', solution: 'inline int maxOfTwo(int a, int b) { return a > b ? a : b; }' },
    ],
    revisionNotes: [
      'inline evaluates parameters ONCE and enforces types; macros do raw text substitution.',
      'The compiler treats inline as a strong hint, not a mandatory override.',
    ],
  }),

  makeOopTopic({
    id: 'oop-manipulators',
    moduleNumber: 2,
    title: 'Manipulator Functions',
    shortTitle: 'I/O Manipulators',
    difficulty: 'Beginner',
    estimatedMinutes: 15,
    subtopics: ['endl', 'setw & setfill', 'fixed & setprecision', 'boolalpha'],
    learningObjectives: [
      'Format column alignment, padding, and floating-point precision with <iomanip>.',
      'Distinguish non-parameterized manipulators (endl) from parameterized ones (setw).',
    ],
    whatIsIt:
      'Manipulators are special helper functions/objects inserted directly into C++ streams (`<<` or `>>`) to control output formatting such as width, padding, decimal precision, and base.',
    definition:
      'Defined in `<iostream>` and `<iomanip>`, manipulators alter stream formatting state flags (most persistently, while `setw(n)` applies only to the very next item).',
    whyNeedIt:
      'Clean CLI reports, financial tables, and competitive programming answers (e.g. exact 6 decimal places) rely on crisp deterministic formatting.',
    detailedExplanation: [
      'Parameterless manipulators (`endl`, `fixed`, `boolalpha`, `hex`) come from `<iostream>` / `<ios>`.',
      'Parameterized manipulators (`setw(w)`, `setprecision(p)`, `setfill(ch)`) require `#include <iomanip>`.',
      'Crucial catch: `setw(n)` resets immediately after the NEXT printed field, whereas `fixed` and `setprecision(n)` stay active until changed!',
    ],
    syntax: `#include <iomanip>
cout << setw(8) << setfill('0') << 42 << fixed << setprecision(2) << 3.14159;`,
    workingPrinciple: [
      'Stream invokes manipulator callbacks on itself to update formatting width, fill character, and precision flags.',
    ],
    realWorldAnalogy:
      'Manipulators act like inline formatting stamps on a printing press—switching font alignment (`setw`) or decimal rounding (`setprecision`) right inside the print stream.',
    diagramNote: 'Stream formats numbers cleanly using width, fill, and fixed precision flags.',
    algorithmSteps: [
      'Set column width with `setw(5)`.',
      'Configure decimal output with `fixed << setprecision(2)`.',
    ],
    cppCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double price = 49.5678;
    cout << "ID=" << setw(4) << setfill('0') << 7
         << " | Price=" << fixed << setprecision(2) << price << endl;
    return 0;
}`,
    cppInputOutput: { input: '7, 49.5678', output: 'ID=0007 | Price=49.57' },
    codeExplanations: [
      { statement: 'setw(4) << setfill(\'0\') << 7', detail: 'Pads integer 7 to 4 characters wide using leading zeros: 0007.' },
      { statement: 'fixed << setprecision(2) << price', detail: 'Formats floating point to exactly 2 digits after decimal point: 49.57.' },
    ],
    dryRun: {
      sampleInput: 'id=7, price=49.5678',
      steps: [
        { step: '1', variables: 'width=4, fill=0', state: 'Padded', note: '7 renders as "0007"' },
        { step: '2', variables: 'fixed, prec=2', state: 'Rounded', note: '49.5678 rounds to "49.57"' },
      ],
      finalOutput: 'ID=0007 | Price=49.57',
    },
    timeComplexity: { best: 'O(w)', average: 'O(w)', worst: 'O(w)', explanation: 'Linear in formatted field width w.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Updates existing ios formatting flags.' },
    commonMistakes: [
      'Forgetting `#include <iomanip>` when using `setw` or `setprecision`.',
      'Expecting `setw(6)` to persist across multiple fields without repeating it.',
    ],
    interviewQuestions: [
      { question: 'Which manipulator applies only to the next output item rather than remaining sticky?', answer: 'setw(n) resets back to 0 immediately after formatting the next value.' },
    ],
    mcq: [
      {
        id: 'mcq-man-1',
        question: 'Which header provides `setw()` and `setprecision()`?',
        options: ['<iostream>', '<iomanip>', '<string>', '<cstdio>'],
        correctIndex: 1,
        explanation: '<iomanip> defines parameterized stream manipulators.',
      },
    ],
    practicePrompts: [
      { id: 'pp-man-1', question: 'Print `true` instead of `1` using a stream manipulator.', hint: 'Insert `boolalpha` before the boolean.', solution: 'cout << boolalpha << true; // prints true' },
    ],
    revisionNotes: [
      '`setw` is non-sticky (one output only); `setprecision`/`fixed`/`boolalpha` are sticky.',
    ],
  }),

  makeOopTopic({
    id: 'oop-function-overloading',
    moduleNumber: 2,
    title: 'Function Overloading',
    shortTitle: 'Function Overloading',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['Compile-Time Polymorphism', 'Name Mangling', 'Overload Resolution Rules'],
    learningObjectives: [
      'Write multiple functions sharing the same name with distinct parameter signatures.',
      'Explain why return type alone cannot distinguish overloaded functions.',
    ],
    whatIsIt:
      'Function overloading lets you define multiple functions with the exact same name in the same scope, provided their parameter lists differ in count, types, or type order.',
    definition:
      'Overloading is a form of compile-time polymorphism resolved statically using parameter signatures via compiler name mangling.',
    whyNeedIt:
      'Improves API readability—calling `area(5)` for a square, `area(4, 6)` for a rectangle, or `area(2.5)` for a circle beats remembering `areaSq`, `areaRect`, `areaCircle`.',
    detailedExplanation: [
      'Valid differentiators: number of parameters (`f(int)` vs `f(int, int)`), parameter types (`f(int)` vs `f(double)`), or order (`f(int, double)` vs `f(double, int)`).',
      'Invalid differentiators: return type alone (`int f(int)` vs `double f(int)` causes compile error because callers may discard return values!).',
      'Under the hood, the C++ compiler encodes signatures into unique linker names ("name mangling").',
    ],
    syntax: `int add(int a, int b);
double add(double a, double b);
int add(int a, int b, int c);`,
    workingPrinciple: [
      'Compiler collects all candidate functions named `add`.',
      'Ranks argument conversions (exact match -> promotion -> standard conversion) and selects the unique best match.',
    ],
    realWorldAnalogy:
      'Like a universal "print" button: sending a photo prints graphics, while sending a spreadsheet prints rows, yet both respond to "print".',
    diagramNote: 'Compiler resolves add(2,3) -> int overload vs add(1.5,2.5) -> double overload at compile time.',
    algorithmSteps: [
      'Define integer `area(int)` for square.',
      'Define two-parameter `area(int, int)` for rectangle.',
      'Call both with matching arguments.',
    ],
    cppCode: `#include <iostream>
using namespace std;

int area(int side) { return side * side; }
int area(int w, int h) { return w * h; }

int main() {
    cout << "Square=" << area(5) << ", Rect=" << area(4, 6) << endl;
    return 0;
}`,
    cppInputOutput: { input: 'area(5), area(4,6)', output: 'Square=25, Rect=24' },
    codeExplanations: [
      { statement: 'int area(int side)', detail: 'Selected when 1 int argument is passed.' },
      { statement: 'int area(int w, int h)', detail: 'Selected when 2 int arguments are passed.' },
    ],
    dryRun: {
      sampleInput: 'area(5), area(4, 6)',
      steps: [
        { step: '1', variables: 'match=area(int)', state: 'Static Bind', note: 'area(5) -> 25' },
        { step: '2', variables: 'match=area(int,int)', state: 'Static Bind', note: 'area(4,6) -> 24' },
      ],
      finalOutput: 'Square=25, Rect=24',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Resolved completely at compile time; zero runtime dispatch cost.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'No vtable or extra metadata needed.' },
    commonMistakes: [
      'Trying to overload solely by return type (`int foo()` and `double foo()`).',
      'Passing literals like `f(2.5)` when candidates are `f(float)` and `f(int)` -> ambiguous conversion!',
    ],
    interviewQuestions: [
      { question: 'What is Name Mangling in C++?', answer: 'The compiler encodes each overloaded function’s parameter types into its internal symbol name so the linker can distinguish them.' },
    ],
    mcq: [
      {
        id: 'mcq-ov-1',
        question: 'Can two functions in the same scope differ ONLY by return type?',
        options: ['Yes, always', 'Yes, if declared inline', 'No, compile error', 'Only inside classes'],
        correctIndex: 2,
        explanation: 'Return type is not part of overload resolution in C++.',
      },
    ],
    practicePrompts: [
      { id: 'pp-ov-1', question: 'Overload `display()` for an `int` and a `string`.', hint: 'Keep the same function name `display` with different parameter types.', solution: 'void display(int x); void display(const string& s);' },
    ],
    revisionNotes: [
      'Overloads MUST differ in parameter count, types, or order.',
      'Return type alone NEVER participates in overload resolution.',
    ],
  }),

  makeOopTopic({
    id: 'oop-scope-rules',
    moduleNumber: 2,
    title: 'Scope Rules',
    shortTitle: 'Scope Rules & ::',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    subtopics: ['Local Block Scope', 'Shadowing', 'Global Scope ::x', 'Class & Namespace Scope'],
    learningObjectives: [
      'Trace variable lookup from innermost block outward to function, class, and global scope.',
      'Use the unary scope resolution operator `::var` to access hidden global variables.',
    ],
    whatIsIt:
      'Scope rules define the region of source code where a variable or function identifier is visible and bound to a specific memory location.',
    definition:
      'C++ resolves identifiers lexically from innermost block scope `{ ... }` -> enclosing function -> class scope -> namespace/global scope, using `::x` to bypass local shadowing.',
    whyNeedIt:
      'Prevents variable name collisions across files/functions while clarifying how shadowing and variable lifetimes behave.',
    detailedExplanation: [
      'Local variables inside `{ ... }` shadow outer variables of the same name and are destroyed when execution exits `}`.',
      'Unary `::val` reaches past all local/class blocks directly to global namespace `val`.',
      'Class members belong to class scope and require `obj.` or `ClassName::` from outside.',
    ],
    syntax: `int x = 100; // global
void demo() {
    int x = 10; // shadows global x
    cout << x << " vs " << ::x; // 10 vs 100
}`,
    workingPrinciple: [
      'Compiler maintains nested symbol tables per `{ ... }` block.',
      'Lookup climbs outward until the first matching declaration is found.',
    ],
    realWorldAnalogy:
      'Like looking for a person named "Alex": you check your current classroom first, then your department, then the whole university directory (`::Alex`).',
    diagramNote: 'Inner block x (10) shadows outer/global x (100); unary ::x accesses global directly.',
    algorithmSteps: [
      'Define global variable x = 100.',
      'Shadow with local x = 25 in inner block.',
      'Print both local x and global x.',
    ],
    cppCode: `#include <iostream>
using namespace std;

int g = 100;

int main() {
    int g = 25;
    {
        int x = 5;
        cout << "Inner x=" << x << ", Local g=" << g << endl;
    }
    cout << "After block, Local g=" << g << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Global g=100, Local g=25, Block x=5', output: 'Inner x=5, Local g=25 | After block, Local g=25' },
    codeExplanations: [
      { statement: 'int g = 25;', detail: 'Local variable shadows global `g = 100` inside `main`.' },
      { statement: '{ int x = 5; ... }', detail: 'Block-scoped `x` is destroyed cleanly at the closing brace.' },
    ],
    dryRun: {
      sampleInput: 'g_global=100, g_local=25, x=5',
      steps: [
        { step: '1', variables: 'g(main)=25', state: 'Shadowing', note: 'Inner g hides global g' },
        { step: '2', variables: 'x=5', state: 'Inner Block', note: 'x accessible only inside inner braces' },
      ],
      finalOutput: 'Inner x=5, Local g=25 | After block, Local g=25',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Symbol lookup completes strictly at compile time.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Dead block locals reuse stack frame slots.' },
    commonMistakes: [
      'Accessing a loop or `if`-block variable outside its closing brace `}`.',
      'Accidentally shadowing a class member with a parameter without using `this->` or initializer lists.',
    ],
    interviewQuestions: [
      { question: 'How do you access a global variable `val` when shadowed by a local `val`?', answer: 'Use the unary scope resolution operator `::val`.' },
    ],
    mcq: [
      {
        id: 'mcq-scp-1',
        question: 'When does a local variable declared inside an `if { ... }` block get destroyed?',
        options: ['At program end', 'At the closing `}` of the `if` block', 'Never', 'Only on delete'],
        correctIndex: 1,
        explanation: 'Automatic block-scoped variables are destroyed deterministically upon exiting their enclosing `{ ... }` block.',
      },
    ],
    practicePrompts: [
      { id: 'pp-scp-1', question: 'Why is global mutable state discouraged even when `::x` works cleanly?', hint: 'Think about coupling and thread safety.', solution: 'Any function can mutate globals unexpectedly, making debugging and unit testing hard.' },
    ],
    revisionNotes: [
      'Lookup searches innermost block -> enclosing function -> class -> global.',
      'Avoid shadowing whenever possible to keep code readable.',
    ],
  }),

  makeOopTopic({
    id: 'oop-friend-class-function',
    moduleNumber: 2,
    title: 'Friend of a Class – Friend Function and Friend Class',
    shortTitle: 'Friend Function & Class',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    subtopics: ['friend Keyword', 'Symmetric Binary Operators', 'Non-Transitive & Non-Inherited Friendship'],
    learningObjectives: [
      'Grant a non-member function or helper class access to private/protected members using `friend`.',
      'Understand the properties of friendship: not inherited, not symmetric, not transitive.',
    ],
    whatIsIt:
      'A `friend` function or `friend` class is explicitly authorized by a target class to access its private and protected members despite not being a member itself.',
    definition:
      'Declared inside a class with `friend ReturnType fn(Params);` or `friend class Helper;`, friendship opens private visibility selectively to trusted collaborators.',
    whyNeedIt:
      'Essential for binary operators where the left operand isn’t your class (e.g. `cout << obj` or `2.0 * matrix`), or for tightly coupled helpers like a custom Tree/Node iterator.',
    detailedExplanation: [
      'A friend function is NOT a member function—it does not receive a `this` pointer and is invoked without dot notation (`show(box)`).',
      'Three critical rules of friendship: (1) Not mutual/symmetric (A trusts B != B trusts A), (2) Not transitive (friend of a friend is NOT a friend), (3) Not inherited by derived classes.',
      'Use friendship sparingly so encapsulation isn’t needlessly eroded.',
    ],
    syntax: `class Box {
    int width = 15;
    friend void showWidth(const Box& b);
};
void showWidth(const Box& b) { cout << b.width; }`,
    workingPrinciple: [
      'The declaring class explicitly whitelists `showWidth` in its compiler symbol permissions.',
    ],
    realWorldAnalogy:
      'Like giving a trusted home inspector a spare key to inspect your private basement utilities—nobody else on the street gets entry, and the inspector cannot automatically hand that key to others.',
    diagramNote: 'friend showWidth(Box&) link grants direct read access across Box private wall.',
    algorithmSteps: [
      'Declare `private: int secret = 42;` in Vault.',
      'Add `friend int audit(const Vault& v);`.',
      'Read `v.secret` inside `audit()`.',
    ],
    cppCode: `#include <iostream>
using namespace std;

class Vault {
private:
    int secret = 42;
public:
    friend int audit(const Vault& v);
};

int audit(const Vault& v) {
    return v.secret; // Authorized access to private member
}

int main() {
    Vault myVault;
    cout << "Audited secret = " << audit(myVault) << endl;
    return 0;
}`,
    cppInputOutput: { input: 'Vault secret=42', output: 'Audited secret = 42' },
    codeExplanations: [
      { statement: 'friend int audit(const Vault& v);', detail: 'Grants non-member `audit` permission to inspect `Vault::secret`.' },
      { statement: 'return v.secret;', detail: 'Works cleanly only because of the `friend` declaration.' },
    ],
    dryRun: {
      sampleInput: 'audit(myVault)',
      steps: [
        { step: '1', variables: 'myVault.secret=42', state: 'Encapsulated', note: 'Vault created with private secret=42' },
        { step: '2', variables: 'audit()=42', state: 'Friend Access', note: 'audit bypasses private boundary legally' },
      ],
      finalOutput: 'Audited secret = 42',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Compile-time permission check; zero runtime cost.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'No extra runtime metadata.' },
    commonMistakes: [
      'Assuming friendship is inherited by subclasses or transitive between three classes.',
      'Writing `friend` again on the out-of-class function definition (it goes ONLY inside the class).',
    ],
    interviewQuestions: [
      { question: 'Does friendship break encapsulation?', answer: 'When abused, yes; when used deliberately (e.g., `operator<<`), it preserves encapsulation better than making data public via setters.' },
    ],
    mcq: [
      {
        id: 'mcq-fr-1',
        question: 'If class A declares class B as friend, and B declares C as friend, can C access A’s private fields?',
        options: ['Yes, always', 'No, friendship is not transitive', 'Only via static fields', 'Yes, if A inherits C'],
        correctIndex: 1,
        explanation: 'Friendship is neither symmetric nor transitive nor inherited in C++.',
      },
    ],
    practicePrompts: [
      { id: 'pp-fr-1', question: 'Write a `friend int sumBoth(ClassA, ClassB)` using a forward declaration `class ClassB;`.', hint: 'Forward-declare `class ClassB;` above `ClassA` so `ClassA`’s friend prototype compiles.', solution: 'Both classes declare `friend int sumBoth(const ClassA&, const ClassB&);`.' },
    ],
    revisionNotes: [
      'Friendship is NOT symmetric, NOT transitive, NOT inherited.',
      'Declared inside the granting class; defined normally outside without `friend`.',
    ],
  }),

  makeOopTopic({
    id: 'oop-reference-variables',
    moduleNumber: 2,
    title: 'Reference Variables',
    shortTitle: 'Reference Variables',
    difficulty: 'Beginner',
    estimatedMinutes: 18,
    subtopics: ['Alias Semantics', 'Must Initialize', 'Const References', 'Cannot Rebind'],
    learningObjectives: [
      'Declare lvalue reference aliases (`int& ref = x;`) cleanly.',
      'Explain why references must be initialized immediately and cannot be NULL or rebound.',
    ],
    whatIsIt:
      'A reference variable (`T&`) in C++ is an alias (second name) permanently bound to an existing variable’s memory location.',
    definition:
      'Initialized at declaration via `int& ref = original;`, a reference refers to the exact same object in memory without requiring `*` dereferencing syntax.',
    whyNeedIt:
      'Allows safe, readable mutation of caller arguments and prevents expensive object copies (`const string& s`) without risking null pointers.',
    detailedExplanation: [
      'Every operation on `ref` directly modifies `original` because `&ref == &original`.',
      'Rules of references: (1) Must be initialized upon declaration, (2) Cannot bind to nullptr, (3) Cannot be reassigned to alias a different variable later (`ref = other` copies the VALUE into `original`!).',
      'A `const T&` lets functions read huge objects or temporary literals with zero copy overhead.',
    ],
    syntax: `int score = 80;
int& alias = score; // must initialize
alias = 95;         // score is now 95`,
    workingPrinciple: [
      'Compiler maps the alias directly to the target’s memory address (implemented like an auto-dereferenced const pointer).',
    ],
    realWorldAnalogy:
      'A reference is someone’s nickname: calling out "Nick" or "Nicholas" gets the exact same person’s attention—you can’t reattach "Nick" to a stranger.',
    diagramNote: 'Reference `&alias` maps directly to `score @ 0x1000`.',
    algorithmSteps: [
      'Declare `int score = 80`.',
      'Create alias `int& alias = score`.',
      'Assign `alias = 95` and inspect `score`.',
    ],
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int score = 80;
    int& alias = score;
    alias = 95;
    cout << "score=" << score << ", alias=" << alias << endl;
    return 0;
}`,
    cppInputOutput: { input: 'score=80, alias=95', output: 'score=95, alias=95' },
    codeExplanations: [
      { statement: 'int& alias = score;', detail: 'Binds alias permanently to score.' },
      { statement: 'alias = 95;', detail: 'Writes 95 directly to score’s memory address.' },
    ],
    dryRun: {
      sampleInput: 'score=80, alias=95',
      steps: [
        { step: '1', variables: 'score=80', state: 'Bound', note: 'alias refers to same memory slot as score' },
        { step: '2', variables: 'score=95, alias=95', state: 'Mutated', note: 'Updating alias updates score' },
      ],
      finalOutput: 'score=95, alias=95',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', explanation: 'Zero extra copy over primitive pass-by-value.' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'Eliminates copying large structures into function parameters.' },
    commonMistakes: [
      'Writing `int& r;` uninitialized (compile error).',
      'Returning a reference to a local stack variable that dies when the function returns (dangling reference!).',
    ],
    interviewQuestions: [
      { question: 'Why should large objects be passed as `const T&`?', answer: 'Avoids copying the entire object while guaranteeing the callee cannot mutate it.' },
    ],
    mcq: [
      {
        id: 'mcq-ref-1',
        question: 'If `int x = 5, y = 10; int& r = x; r = y;`, what are `x` and `y` afterward?',
        options: ['x=5, y=10 (r now aliases y)', 'x=10, y=10', 'Compile Error', 'x=15, y=10'],
        correctIndex: 1,
        explanation: 'References cannot be rebound; `r = y` assigns y’s value (10) into x.',
      },
    ],
    practicePrompts: [
      { id: 'pp-ref-1', question: 'Why does C++ disallow `int& r = nullptr;`?', hint: 'References guarantee validity.', solution: 'A reference must always alias an actual object; nullable indirection belongs to pointers.' },
    ],
    revisionNotes: [
      'A reference is an alias: non-null, must be initialized, cannot be rebound.',
      'Never return a reference to a local variable.',
    ],
  }),

  makeOopTopic({
    id: 'oop-call-mechanisms',
    moduleNumber: 2,
    title: 'Differences between Call by Value, Call by Address and Call by Reference',
    shortTitle: 'Value vs Address vs Reference',
    difficulty: 'Beginner',
    estimatedMinutes: 25,
    subtopics: ['Call by Value', 'Call by Address (*ptr)', 'Call by Reference (&ref)', 'Swap Comparison'],
    learningObjectives: [
      'Contrast whether changes inside a callee affect the caller across all 3 passing modes.',
      'Choose Call by Value, Address, or Reference intentionally in C++ APIs.',
    ],
    whatIsIt:
      'C++ supports three parameter-passing mechanisms: Call by Value (copies value), Call by Address (passes pointer to memory address), and Call by Reference (passes an alias to the original variable).',
    definition:
      'Call by Value creates a local copy (`void f(int x)`); Call by Address accepts an explicit pointer (`void f(int* p)`); Call by Reference aliases the caller’s variable (`void f(int& r)`).',
    whyNeedIt:
      'Choosing wrongly either wastes time copying giant vectors by value or accidentally mutates caller variables you intended to leave read-only.',
    detailedExplanation: [
      'Call by Value: Safest for small primitives when caller should remain unmodified.',
      'Call by Address: Explicit pointer syntax (`&a` at call site, `*p` inside), supports `nullptr` for optional outputs and pointer arithmetic.',
      'Call by Reference: Clean syntax, cannot be null, ideal for in-place mutations like `swap(a, b)` or read-only `const T&`.',
    ],
    syntax: `void byVal(int x);
void byAddr(int* p);
void byRef(int& r);`,
    workingPrinciple: [
      'byVal allocates new stack variable with copied bits.',
      'byAddr stores caller’s address in pointer parameter.',
      'byRef aliases caller’s stack address cleanly.',
    ],
    realWorldAnalogy:
      'Sharing a Google Doc: Call by Value is emailing a PDF copy (edits stay local); Call by Address is sending a URL that could be null; Call by Reference is live co-editing.',
    diagramNote: 'byVal isolates copy at 0x2004; *p and &r both write back to caller x @ 0x1000.',
    algorithmSteps: [
      'Start with x = 10.',
      'Call byVal(x) -> x remains 10.',
      'Call byAddr(&x) -> x becomes 20.',
      'Call byRef(x) -> x becomes 30.',
    ],
    cppCode: `#include <iostream>
using namespace std;

void byVal(int v)  { v += 10; }
void byAddr(int* p){ *p += 10; }
void byRef(int& r) { r += 10; }

int main() {
    int x = 10;
    byVal(x);  cout << "After byVal: "  << x << endl;
    byAddr(&x);cout << "After byAddr: " << x << endl;
    byRef(x);  cout << "After byRef: "  << x << endl;
    return 0;
}`,
    cppInputOutput: { input: 'x=10', output: 'After byVal: 10 | After byAddr: 20 | After byRef: 30' },
    codeExplanations: [
      { statement: 'byVal(x);', detail: 'Mutates local parameter v only; caller x remains 10.' },
      { statement: 'byAddr(&x);', detail: 'Dereferences &x so original memory increases to 20.' },
      { statement: 'byRef(x);', detail: 'Alias r adds 10 directly to caller x -> 30.' },
    ],
    dryRun: {
      sampleInput: 'x=10',
      steps: [
        { step: '1', variables: 'x=10, v=20', state: 'Call by Value', note: 'Only copy changed; x stays 10' },
        { step: '2', variables: 'x=20', state: 'Call by Address', note: '*p mutated original x to 20' },
        { step: '3', variables: 'x=30', state: 'Call by Reference', note: 'r aliased x -> 30' },
      ],
      finalOutput: 'After byVal: 10 | After byAddr: 20 | After byRef: 30',
    },
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(n)', explanation: 'Value copies O(n) bytes for large structs; Ref/Address are O(1).' },
    spaceComplexity: { auxiliary: 'O(1)', explanation: 'No deep copy needed for Address/Reference.' },
    commonMistakes: [
      'Passing `std::vector<int>` by value inside recursion—copying O(N) elements per recursive call causes Time Limit Exceeded!',
    ],
    interviewQuestions: [
      { question: 'When should you prefer Call by Address (`T*`) over Call by Reference (`T&`)?', answer: 'When the parameter is optional (can be `nullptr`) or when pointer reseating is required.' },
    ],
    mcq: [
      {
        id: 'mcq-cm-1',
        question: 'Which passing mechanism avoids copying large objects AND protects the caller from accidental modification?',
        options: ['T param', 'T* param', 'T& param', 'const T& param'],
        correctIndex: 3,
        explanation: '`const T&` passes by reference (zero copy) while disallowing writes inside the callee.',
      },
    ],
    practicePrompts: [
      { id: 'pp-cm-1', question: 'Write `swapRef(int& a, int& b)` and call it cleanly without `&` at call site.', hint: 'Use a temporary int.', solution: 'int t = a; a = b; b = t;' },
    ],
    revisionNotes: [
      'Value = safe copy; Address = nullable pointer; Reference = non-null alias.',
      'Default to `const T&` for read-only non-primitive parameters.',
    ],
  }),

  makeOopTopic({
    id: 'oop-recursion-member',
    moduleNumber: 2,
    title: 'Recursion – Function and Member Function',
    shortTitle: 'Recursion & Member Recursion',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    visualizerKind: 'recursion',
    subtopics: ['Base Case', 'Call Stack Frames', 'Recursive Class Methods'],
    learningObjectives: [
      'Trace stack frame allocation during direct and member-function recursion.',
      'Pass hidden `this` pointer automatically across recursive member calls.',
    ],
    whatIsIt:
      'Recursion occurs when a standalone function or a class member function invokes itself on a smaller subproblem until reaching a terminating base case.',
    definition:
      'In member recursion, `obj.fn(n)` implicitly carries the same `this` object pointer across every recursive stack frame while changing parameter state.',
    whyNeedIt:
      'Algorithms over recursive structures (like `TreeNode::height()` or `LinkedList::printReverse()`) read naturally as recursive methods bound to an object.',
    detailedExplanation: [
      'Every recursive call pushes a new activation record containing local parameters, return address, and (for methods) the object’s `this` pointer.',
      'Missing or unreachable base cases exhaust the program call stack ("Stack Overflow").',
      'Tail recursion may be optimized into a loop by `-O2` compilers when the recursive call is the very last operation.',
    ],
    syntax: `class MathUtil {
public:
    int fact(int n) {
        if (n <= 1) return 1;
        return n * fact(n - 1); // passes same 'this'
    }
};`,
    workingPrinciple: [
      'Stack winds downward pushing `fact(4) -> fact(3) -> fact(2) -> fact(1)`.',
      'Base case returns 1; frames unwind multiplying back up `2 -> 6 -> 24`.',
    ],
    realWorldAnalogy:
      'Standing between two mirrors: each smaller reflection waits for the innermost image (base case) before returning back out.',
    diagramNote: 'Call stack frames wind down until base case n <= 1, then unwind results upward.',
    algorithmSteps: [
      'Check base case `n <= 1` first.',
      'Recurse on `n - 1` inside same object via `fact(n - 1)`.',
      'Multiply returned value by `n`.',
    ],
    cppCode: `#include <iostream>
using namespace std;

class MathTool {
public:
    int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
};

int main() {
    MathTool mt;
    cout << "5! = " << mt.factorial(5) << endl;
    return 0;
}`,
    cppInputOutput: { input: 'n=5', output: '5! = 120' },
    codeExplanations: [
      { statement: 'if (n <= 1) return 1;', detail: 'Base case stops infinite recursion cleanly.' },
      { statement: 'return n * factorial(n - 1);', detail: 'Recursive member call preserves `this` across stack frames.' },
    ],
    dryRun: {
      sampleInput: 'mt.factorial(4)',
      steps: [
        { step: '1', variables: 'n=4', state: 'Push Frame', note: 'Waits for factorial(3)' },
        { step: '2', variables: 'n=1', state: 'Base Case', note: 'Returns 1 upward' },
        { step: '3', variables: 'ans=24', state: 'Unwound', note: '4 * 3 * 2 * 1 = 24' },
      ],
      finalOutput: '4! = 24',
    },
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)', explanation: 'Makes n recursive frames.' },
    spaceComplexity: { auxiliary: 'O(n)', explanation: 'Requires O(n) call-stack frames.' },
    commonMistakes: [
      'Forgetting the base case or stepping `fact(n)` instead of `fact(n - 1)`, causing Stack Overflow.',
    ],
    interviewQuestions: [
      { question: 'What is stored in each recursive member call frame?', answer: 'Parameters, local variables, return address, and the implicit `this` pointer.' },
    ],
    mcq: [
      {
        id: 'mcq-rec-m-1',
        question: 'What happens if a recursive member function has no base case?',
        options: ['Compiles as an infinite while(1) loop safely', 'Stack Overflow runtime crash', 'Returns 0 automatically', 'Skips execution'],
        correctIndex: 1,
        explanation: 'Unbounded stack frames eventually exhaust the call stack memory.',
      },
    ],
    practicePrompts: [
      { id: 'pp-rec-m-1', question: 'Write a recursive `sumDigits(int n)` method inside `MathTool`.', hint: 'If `n == 0` return 0; else `(n % 10) + sumDigits(n / 10)`.', solution: 'sumDigits(123) returns 6.' },
    ],
    revisionNotes: [
      'Always define the base case first before the recursive call.',
      'Member recursion carries `this` implicitly across every frame.',
    ],
  }),
];
