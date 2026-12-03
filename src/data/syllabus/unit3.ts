import { TopicDefinition } from '../../types/syllabus';

export const UNIT3_TOPICS: TopicDefinition[] = [
  {
    id: 'stack-intro-representation',
    unitId: 'unit-3',
    unitNumber: 3,
    title: 'Stack: Introduction, Array & List Representation, Traversal',
    shortTitle: 'Stack Intro & Representations',
    subtopics: ['LIFO Principle', 'Array Representation (TOP)', 'Linked List Representation', 'Stack Traversal'],
    learningObjectives: [
      'Understand Last-In, First-Out (LIFO) semantics.',
      'Compare fixed-capacity Array Stack vs dynamic Linked-List Stack.',
    ],
    visualizerKind: 'stack',
    visualizerPreset: 'representation',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'A Stack is a linear data structure following LIFO (Last-In, First-Out): insertions and removals happen only at one end called TOP.',
      whyNeedIt:
        'Function call frames, undo history, expression parsing, and depth-first traversal all naturally follow LIFO order.',
      realWorldAnalogy:
        'A vertical stack of cafeteria plates: the last plate placed on top is always the first plate taken off.',
      howItWorks: [
        'Array Representation: uses an array S[cap] and integer TOP initialized to -1.',
        'Linked List Representation: TOP is the head pointer; pushing inserts at head in O(1).',
        'Traversal displays elements from TOP down to the base.',
      ],
      algorithmSteps: [
        'Initialize TOP = -1 (Array) or top = nullptr (Linked List).',
        'Check isEmpty() via TOP == -1.',
        'To traverse, iterate i from TOP down to 0 (or follow top->next).',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct ArrayStack {
    int data[5];
    int top = -1;
    void push(int x) { if (top < 4) data[++top] = x; }
    void traverse() {
        for (int i = top; i >= 0; i--) cout << data[i] << " ";
        cout << endl;
    }
};

int main() {
    ArrayStack st;
    st.push(10); st.push(20); st.push(30);
    st.traverse();
    return 0;
}`,
      cppInputOutput: {
        input: 'Push 10, 20, 30',
        output: '30 20 10',
      },
      timeComplexity: {
        best: 'O(1) push/pop/peek',
        average: 'O(1)',
        worst: 'O(n) traversal',
        explanation: 'All single-element stack operations touch only TOP in O(1).',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Array stack reserves fixed capacity; linked stack allocates per node.',
      },
      commonMistakes: [
        'Initializing TOP = 0 instead of -1 for a 0-indexed empty array stack.',
      ],
      importantObservations: [
        'Toggle between Array Representation and Linked List Representation right inside the 3D scene!',
      ],
      practiceQuestions: [
        {
          id: 'p-3-1',
          question: 'When does a Linked List stack overflow?',
          hint: 'Does a linked list have a fixed array capacity?',
          solution: 'Only when system heap memory is completely exhausted (practically no fixed capacity overflow).',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-1',
          question: 'In a 0-indexed array implementation of a stack, what value of TOP indicates an empty stack?',
          options: ['0', '1', '-1', 'capacity'],
          correctIndex: 2,
          explanation: 'When TOP is -1, the first push increments TOP to 0 and places the item at index 0.',
        },
      ],
    },
  },
  {
    id: 'stack-push-pop',
    unitId: 'unit-3',
    unitNumber: 3,
    title: 'Stack Operations: Push, Pop, Overflow & Underflow',
    shortTitle: 'Push, Pop & Overflow',
    subtopics: ['Push Operation', 'Pop Operation', 'TOP Pointer Movement', 'Stack Overflow & Underflow'],
    learningObjectives: [
      'Execute Push and Pop interactively and watch TOP move in 3D.',
      'Handle Stack Overflow (TOP == cap - 1) and Stack Underflow (TOP == -1).',
    ],
    visualizerKind: 'stack',
    visualizerPreset: 'operations',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Push places an item onto the top of the stack; Pop removes and returns the topmost item. Overflow and Underflow protect against invalid bounds.',
      whyNeedIt:
        'Pushing into a full fixed stack corrupts memory (Overflow); popping an empty stack crashes (Underflow).',
      realWorldAnalogy:
        'Trying to stuff one more tennis ball into a full 3-ball tube causes Overflow; reaching into an empty tube is Underflow.',
      howItWorks: [
        'Push(x): If top == capacity - 1 -> Overflow. Else top++; stack[top] = x.',
        'Pop(): If top == -1 -> Underflow. Else val = stack[top]; top--; return val.',
      ],
      algorithmSteps: [
        'Push(x): check top == MAX - 1; if not, increment top and store x.',
        'Pop(): check top == -1; if not, read stack[top] and decrement top.',
      ],
      cppCode: `#include <iostream>
using namespace std;

class Stack {
    int arr[4], top = -1, cap = 4;
public:
    void push(int x) {
        if (top == cap - 1) { cout << "Stack Overflow!\\n"; return; }
        arr[++top] = x;
    }
    int pop() {
        if (top == -1) { cout << "Stack Underflow!\\n"; return -1; }
        return arr[top--];
    }
};

int main() {
    Stack s;
    s.push(10); s.push(20);
    cout << "Popped: " << s.pop() << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Push 10, Push 20, Pop',
        output: 'Popped: 20',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(1)',
        worst: 'O(1)',
        explanation: 'Push and Pop adjust TOP by 1 without loops.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Constant extra work per operation.',
      },
      commonMistakes: [
        'Doing arr[top++] = x when top starts at -1 (writes at arr[-1]!). Use ++top.',
      ],
      importantObservations: [
        'Test Overflow by pushing past capacity in the interactive 3D stack!',
      ],
      practiceQuestions: [
        {
          id: 'p-3-2',
          question: 'If we push A, B, pop, push C, pop, pop — what is the output sequence?',
          hint: 'Trace LIFO at every pop.',
          solution: 'B, C, A.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-2',
          question: 'Attempting to pop from an empty stack causes:',
          options: ['Stack Overflow', 'Stack Underflow', 'Segmentation Sort', 'Heapify'],
          correctIndex: 1,
          explanation: 'Popping when TOP == -1 triggers Stack Underflow.',
        },
      ],
    },
  },
  {
    id: 'polish-notation',
    unitId: 'unit-3',
    unitNumber: 3,
    title: 'Arithmetic Expressions & Polish Notation',
    shortTitle: 'Polish Notation',
    subtopics: ['Infix (A + B)', 'Prefix / Polish (+ A B)', 'Postfix / Reverse Polish (A B +)', 'Operator Precedence'],
    learningObjectives: [
      'Distinguish Infix, Prefix (Polish), and Postfix (Reverse Polish) notations.',
      'Understand why compilers convert Infix into Postfix/Prefix to eliminate parentheses.',
    ],
    visualizerKind: 'expression',
    visualizerPreset: 'infix-to-postfix',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Polish Notation (Prefix) and Reverse Polish Notation (Postfix) write operators before or after their operands so expressions need ZERO parentheses.',
      whyNeedIt:
        'Humans read Infix (3 + 4 * 2), which is ambiguous without precedence rules and parentheses. Computers evaluate Postfix (3 4 2 * +) cleanly in a single left-to-right stack scan.',
      realWorldAnalogy:
        'Instead of saying "(add sugar and milk) then pour coffee", Postfix gives ingredients first then the action: "sugar milk add coffee pour".',
      howItWorks: [
        'Infix: Operator between operands -> A + B.',
        'Prefix (Polish): Operator before operands -> + A B.',
        'Postfix (Reverse Polish): Operator after operands -> A B +.',
        'Precedence order: ^ (highest, right-assoc) > * / > + - (lowest).',
      ],
      algorithmSteps: [
        'Identify operator precedence (^ > *,/ > +,-).',
        'Group subexpressions with highest precedence first.',
        'Place operator before operands for Prefix or after operands for Postfix.',
      ],
      cppCode: `#include <iostream>
using namespace std;

int precedence(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

int main() {
    cout << "Precedence of * : " << precedence('*') << endl;
    cout << "Infix: (A+B)*C => Postfix: AB+C* , Prefix: *+ABC\\n";
    return 0;
}`,
      cppInputOutput: {
        input: 'Infix: (A+B)*C',
        output: 'Postfix: AB+C* , Prefix: *+ABC',
      },
      timeComplexity: {
        best: 'O(n)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Token scanning runs linearly in the expression length n.',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Operator stack holds at most n operators/parentheses.',
      },
      commonMistakes: [
        'Treating ^ (exponentiation) as left-associative when it is right-associative (2^3^2 = 2^9).',
      ],
      importantObservations: [
        'Postfix and Prefix never require parentheses because operator order is already baked into position.',
      ],
      practiceQuestions: [
        {
          id: 'p-3-3',
          question: 'Convert A + B * C manually to both Postfix and Prefix.',
          hint: 'Multiply has higher precedence than add.',
          solution: 'Postfix: A B C * + ; Prefix: + A * B C.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-3',
          question: 'Which notation places the operator AFTER its operands and requires no parentheses?',
          options: ['Infix', 'Prefix (Polish)', 'Postfix (Reverse Polish)', 'Binary'],
          correctIndex: 2,
          explanation: 'Postfix (Reverse Polish Notation) writes operands first followed by the operator.',
        },
      ],
    },
  },
  {
    id: 'expression-transformation',
    unitId: 'unit-3',
    unitNumber: 3,
    title: 'Expression Transformation: Infix to Postfix & Prefix',
    shortTitle: 'Expression Transformation',
    subtopics: ['Shunting-Yard Algorithm', 'Infix to Postfix', 'Infix to Prefix (Reverse-Scan)', 'Custom Expression Input'],
    learningObjectives: [
      'Convert any custom infix expression to Postfix or Prefix using a 3D operator stack.',
      'See precedence comparisons and parenthesis matching step by step.',
    ],
    visualizerKind: 'expression',
    visualizerPreset: 'infix-to-postfix',
    estimatedMinutes: 15,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Expression Transformation converts human-friendly Infix formulas into Postfix or Prefix using a stack to reorder operators by precedence.',
      whyNeedIt:
        'Every calculator, spreadsheet engine, and compiler parses mathematical expressions using this exact stack algorithm.',
      realWorldAnalogy:
        'A train siding track (the stack): cargo cars (operands) roll straight onto the output track, while switches (operators) wait on the siding until higher-priority ones pass.',
      howItWorks: [
        'Infix -> Postfix: operands go straight to output; "(" pushes; ")" pops until "("; operators pop >= precedence operators then push.',
        'Infix -> Prefix: reverse the expression (swapping "(" and ")"), convert to modified postfix, then reverse the result!',
      ],
      algorithmSteps: [
        'Scan tokens left to right.',
        'If operand: append to output.',
        'If "(": push to stack. If ")": pop to output until "(".',
        'If operator: while stack top has >= precedence, pop to output; then push current operator.',
        'After scan: pop all remaining operators to output.',
      ],
      cppCode: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

int prec(char c) { return (c=='^') ? 3 : (c=='*'||c=='/') ? 2 : (c=='+'||c=='-') ? 1 : 0; }

string infixToPostfix(const string& exp) {
    stack<char> st; string out;
    for (char c : exp) {
        if (isalnum(c)) out += c;
        else if (c == '(') st.push(c);
        else if (c == ')') {
            while (!st.empty() && st.top() != '(') { out += st.top(); st.pop(); }
            if (!st.empty()) st.pop();
        } else {
            while (!st.empty() && prec(st.top()) >= prec(c)) { out += st.top(); st.pop(); }
            st.push(c);
        }
    }
    while (!st.empty()) { out += st.top(); st.pop(); }
    return out;
}

int main() {
    cout << infixToPostfix("(A+B)*C-D") << endl;
    return 0;
}`,
      cppInputOutput: {
        input: '(A+B)*C-D',
        output: 'AB+C*D-',
      },
      timeComplexity: {
        best: 'O(n)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Each token is pushed and popped from the stack at most once.',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Stack and output string hold up to n characters.',
      },
      commonMistakes: [
        'Forgetting to pop the matching "(" off the stack when encountering ")".',
        'Not popping remaining operators after reaching the end of the expression.',
      ],
      importantObservations: [
        'Type your own expression and switch between Infix -> Postfix and Infix -> Prefix in the interactive controls!',
      ],
      practiceQuestions: [
        {
          id: 'p-3-4',
          question: 'Convert A + B * (C - D) to Postfix.',
          hint: 'Evaluate (C - D) -> CD-, then multiply by B, then add A.',
          solution: 'A B C D - * +',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-4',
          question: 'When converting Infix to Postfix and seeing a closing parenthesis ")", what do you do?',
          options: [
            'Push ")" onto the stack',
            'Pop and output operators until "(" is reached, then discard "("',
            'Clear the entire output',
            'Ignore it',
          ],
          correctIndex: 1,
          explanation: 'Everything inside the parentheses finishes before the outer expression continues.',
        },
      ],
    },
  },
  {
    id: 'expression-evaluation',
    unitId: 'unit-3',
    unitNumber: 3,
    title: 'Postfix Expression Evaluation',
    shortTitle: 'Expression Evaluation',
    subtopics: ['Operand Stack', 'Popping op2 then op1', 'Evaluating Custom Expressions'],
    learningObjectives: [
      'Evaluate a Postfix expression using a value stack in one left-to-right pass.',
      'Avoid operand-order bugs for subtraction and division (op1 - op2, NOT op2 - op1).',
    ],
    visualizerKind: 'expression',
    visualizerPreset: 'postfix-eval',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Postfix Evaluation computes the numeric result of a Reverse Polish expression using a stack to hold intermediate numbers.',
      whyNeedIt:
        'Stack-based virtual machines (JVM, WebAssembly, PostScript) evaluate arithmetic using this exact push/pop pattern.',
      realWorldAnalogy:
        'An RPN scientific calculator: enter 5, enter 3, press + -> stack turns {5, 3} into {8}.',
      howItWorks: [
        'Scan tokens left to right.',
        'If token is a number, push it onto the stack.',
        'If token is an operator, pop op2 (first popped!) and op1 (second popped!).',
        'Compute (op1 op op2) and push the result back.',
        'The final remaining item on the stack is the answer.',
      ],
      algorithmSteps: [
        'For each token in postfix:',
        '  If number -> stack.push(number).',
        '  If operator -> op2 = pop(), op1 = pop(), push(op1 op op2).',
        'Return stack.top().',
      ],
      cppCode: `#include <iostream>
#include <stack>
#include <sstream>
using namespace std;

int evalPostfix(const string& expr) {
    stack<int> st;
    istringstream iss(expr);
    string tok;
    while (iss >> tok) {
        if (isdigit(tok[0])) st.push(stoi(tok));
        else {
            int op2 = st.top(); st.pop();
            int op1 = st.top(); st.pop();
            if (tok == "+") st.push(op1 + op2);
            else if (tok == "-") st.push(op1 - op2);
            else if (tok == "*") st.push(op1 * op2);
            else if (tok == "/") st.push(op1 / op2);
        }
    }
    return st.top();
}

int main() {
    cout << evalPostfix("5 3 2 * + 4 -") << endl;
    return 0;
}`,
      cppInputOutput: {
        input: '"5 3 2 * + 4 -"',
        output: '7',
      },
      timeComplexity: {
        best: 'O(n)',
        average: 'O(n)',
        worst: 'O(n)',
        explanation: 'Every token is pushed/popped at most once.',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Stack holds at most O(n) operands.',
      },
      commonMistakes: [
        'Computing op2 - op1 instead of op1 - op2 (or op2 / op1 instead of op1 / op2)! Remember the first pop is the RIGHT operand.',
      ],
      importantObservations: [
        'Enter your own space-separated postfix expression (e.g. "6 2 / 3 +") in the interactive panel to evaluate it live!',
      ],
      practiceQuestions: [
        {
          id: 'p-3-5',
          question: 'Evaluate the postfix expression: 8 2 / 3 -',
          hint: 'Pop op2=2, op1=8 for "/"; then pop op2=3, op1=4 for "-".',
          solution: '(8 / 2) - 3 = 4 - 3 = 1.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-5',
          question: 'When evaluating "10 4 -" using a stack, what is popped first and what is the result?',
          options: [
            '10 popped first; result is -6',
            '4 popped first (op2), 10 second (op1); result is 6',
            '4 popped first; result is -6',
            'Overflow occurs',
          ],
          correctIndex: 1,
          explanation: '4 is pushed last, so 4 is popped first as op2, and 10 - 4 = 6.',
        },
      ],
    },
  },
  {
    id: 'queue-intro-representation',
    unitId: 'unit-3',
    unitNumber: 3,
    title: 'Queue: Array & List Representation, Traversal',
    shortTitle: 'Queue Intro & Representations',
    subtopics: ['FIFO Principle', 'Linear & Circular Array Queue', 'Linked List Queue', 'FRONT & REAR Pointers'],
    learningObjectives: [
      'Understand First-In, First-Out (FIFO) behavior with FRONT and REAR pointers.',
      'See why Circular Arrays prevent wasted empty slots at the front.',
    ],
    visualizerKind: 'queue',
    visualizerPreset: 'representation',
    estimatedMinutes: 12,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'A Queue is a linear FIFO (First-In, First-Out) data structure where additions happen at REAR and removals happen at FRONT.',
      whyNeedIt:
        'Queues model fairness and buffering: CPU task scheduling, print spoolers, network packet buffers, and BFS graph traversal.',
      realWorldAnalogy:
        'A ticket counter line: the first person to join the line (FRONT) gets served first, while newcomers join at the back (REAR).',
      howItWorks: [
        'Array Representation tracks front and rear indices; circular wrap uses (index + 1) % capacity.',
        'Linked List Representation keeps head (front) and tail (rear) pointers for O(1) enqueue & dequeue.',
        'Traversal walks from FRONT to REAR.',
      ],
      algorithmSteps: [
        'Initialize front = 0, rear = -1, size = 0 (or front = rear = nullptr).',
        'Enqueue inserts at rear; Dequeue removes from front.',
        'Traverse from front up to rear.',
      ],
      cppCode: `#include <iostream>
using namespace std;

struct CircularQueue {
    int arr[5], front = 0, rear = -1, count = 0, cap = 5;
    void enqueue(int x) {
        if (count == cap) return;
        rear = (rear + 1) % cap;
        arr[rear] = x;
        count++;
    }
    void traverse() {
        for (int i = 0; i < count; i++)
            cout << arr[(front + i) % cap] << " ";
        cout << endl;
    }
};

int main() {
    CircularQueue q;
    q.enqueue(10); q.enqueue(20); q.enqueue(30);
    q.traverse();
    return 0;
}`,
      cppInputOutput: {
        input: 'Enqueue 10, 20, 30',
        output: '10 20 30',
      },
      timeComplexity: {
        best: 'O(1) enqueue/dequeue',
        average: 'O(1)',
        worst: 'O(n) traversal',
        explanation: 'Front and Rear operations take constant time.',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Capacity n array or n linked nodes.',
      },
      commonMistakes: [
        'Using a non-circular linear array where dequeueing leaves permanently unusable empty slots at index 0.',
      ],
      importantObservations: [
        'Toggle between Circular Array and Linked List representation in the 3D viewer.',
      ],
      practiceQuestions: [
        {
          id: 'p-3-6',
          question: 'Why do we use (rear + 1) % capacity in a circular queue?',
          hint: 'What happens when rear reaches capacity - 1?',
          solution: 'Modulo wraps rear back to index 0 when space was freed by earlier dequeues.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-6',
          question: 'In a queue, insertions occur at ___ and deletions occur at ___.',
          options: ['FRONT, REAR', 'REAR, FRONT', 'TOP, TOP', 'MID, END'],
          correctIndex: 1,
          explanation: 'FIFO adds new items at REAR and serves old items from FRONT.',
        },
      ],
    },
  },
  {
    id: 'queue-operations',
    unitId: 'unit-3',
    unitNumber: 3,
    title: 'Queue Insertion & Deletion (Enqueue / Dequeue)',
    shortTitle: 'Queue Enqueue & Dequeue',
    subtopics: ['Enqueue at REAR', 'Dequeue at FRONT', 'Overflow & Underflow'],
    learningObjectives: [
      'Watch FRONT and REAR pointers advance as items enter and leave.',
      'Understand Queue Full and Queue Empty edge cases.',
    ],
    visualizerKind: 'queue',
    visualizerPreset: 'operations',
    estimatedMinutes: 10,
    difficulty: 'Beginner',
    content: {
      whatIsIt:
        'Enqueue inserts an item at the REAR of the queue; Dequeue removes the item at the FRONT.',
      whyNeedIt:
        'Maintains strict arrival order across asynchronous producers and consumers.',
      realWorldAnalogy:
        'A car wash tunnel: cars enter at the back (REAR) and exit clean from the front (FRONT).',
      howItWorks: [
        'Enqueue(x): Check overflow; advance rear = (rear + 1) % cap; store x.',
        'Dequeue(): Check underflow; read arr[front]; advance front = (front + 1) % cap.',
      ],
      algorithmSteps: [
        'Enqueue(x): if count == cap -> Overflow; else rear = (rear + 1) % cap, arr[rear] = x, count++.',
        'Dequeue(): if count == 0 -> Underflow; else val = arr[front], front = (front + 1) % cap, count--.',
      ],
      cppCode: `#include <iostream>
using namespace std;

class Queue {
    int arr[4], front = 0, rear = -1, cnt = 0, cap = 4;
public:
    void enqueue(int x) {
        if (cnt == cap) { cout << "Queue Full\\n"; return; }
        rear = (rear + 1) % cap; arr[rear] = x; cnt++;
    }
    int dequeue() {
        if (cnt == 0) { cout << "Queue Empty\\n"; return -1; }
        int v = arr[front]; front = (front + 1) % cap; cnt--; return v;
    }
};

int main() {
    Queue q;
    q.enqueue(5); q.enqueue(12);
    cout << "Served: " << q.dequeue() << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Enqueue 5, 12; Dequeue',
        output: 'Served: 5',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(1)',
        worst: 'O(1)',
        explanation: 'Both Enqueue and Dequeue run in constant time.',
      },
      spaceComplexity: {
        auxiliary: 'O(1)',
        explanation: 'Constant index updates.',
      },
      commonMistakes: [
        'Confusing front == rear (1 element left vs empty) when not tracking count or leaving 1 sentinel slot.',
      ],
      importantObservations: [
        'Tracking a count variable makes circular queue full/empty checks crystal clear.',
      ],
      practiceQuestions: [
        {
          id: 'p-3-7',
          question: 'If a circular queue of capacity 5 has front = 3, count = 4, at which index does the next enqueue place its item?',
          hint: 'rear is currently (3 + 4 - 1) % 5 = 1.',
          solution: 'Next rear = (1 + 1) % 5 = 2.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-7',
          question: 'What is the time complexity of circular queue Enqueue and Dequeue?',
          options: ['O(1) and O(1)', 'O(n) and O(1)', 'O(1) and O(n)', 'O(n) and O(n)'],
          correctIndex: 0,
          explanation: 'Using modular arithmetic on front and rear keeps both operations O(1).',
        },
      ],
    },
  },
  {
    id: 'priority-queues',
    unitId: 'unit-3',
    unitNumber: 3,
    title: 'Priority Queues',
    shortTitle: 'Priority Queues',
    subtopics: ['Priority Ordering', 'Highest Priority First', 'Array vs Heap Implementation'],
    learningObjectives: [
      'Understand how items dequeue by priority rather than strict arrival time.',
      'Compare sorted-array insertion vs binary heap priority queues.',
    ],
    visualizerKind: 'queue',
    visualizerPreset: 'priority',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'A Priority Queue is a queue where every element carries a priority value, and the element with the highest priority is always served before lower-priority items.',
      whyNeedIt:
        'Hospital ER triage, OS CPU scheduling, and Dijkstra’s shortest path algorithm all depend on serving the most urgent item next.',
      realWorldAnalogy:
        'An emergency room: a heart-attack patient (priority 10) is treated immediately ahead of someone with a mild sprain (priority 2) who arrived earlier.',
      howItWorks: [
        'Each item has (value, priority).',
        'Higher priority items bubble ahead of lower priority items.',
        'Equal priorities preserve FIFO arrival order.',
      ],
      algorithmSteps: [
        'Insert item (val, p) into ordered position by priority.',
        'Dequeue removes the front item (highest priority).',
      ],
      cppCode: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    priority_queue<pair<int, string>> pq; // (priority, task)
    pq.push({2, "Email Sync"});
    pq.push({10, "Critical Alert"});
    pq.push({5, "File Save"});
    while (!pq.empty()) {
        cout << pq.top().second << " (P=" << pq.top().first << ")\\n";
        pq.pop();
    }
    return 0;
}`,
      cppInputOutput: {
        input: '(2, Email Sync), (10, Critical Alert), (5, File Save)',
        output: 'Critical Alert (P=10), File Save (P=5), Email Sync (P=2)',
      },
      timeComplexity: {
        best: 'O(1) peek',
        average: 'O(log n) with Heap / O(n) sorted array',
        worst: 'O(log n) with Heap',
        explanation: 'Sorted arrays insert in O(n) and pop in O(1); Binary Heaps do both in O(log n).',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Stores n (value, priority) pairs.',
      },
      commonMistakes: [
        'Assuming priority queues always mean smallest number = highest priority (some systems use Max-Priority, others Min-Priority).',
      ],
      importantObservations: [
        'Binary Heaps (Unit V) are the gold-standard implementation behind std::priority_queue.',
      ],
      practiceQuestions: [
        {
          id: 'p-3-8',
          question: 'Which graph algorithm in Unit VI requires a Min-Priority Queue?',
          hint: 'It greedily expands the closest unvisited vertex.',
          solution: 'Dijkstra’s Shortest Path Algorithm.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-8',
          question: 'In a Priority Queue, which element is removed when Dequeue is called?',
          options: [
            'The most recently inserted element',
            'The oldest element always',
            'The element with the highest priority',
            'The middle element',
          ],
          correctIndex: 2,
          explanation: 'Priority overrides arrival time; highest-priority elements exit first.',
        },
      ],
    },
  },
  {
    id: 'deques',
    unitId: 'unit-3',
    unitNumber: 3,
    title: 'Double-Ended Queues (Deques)',
    shortTitle: 'Deques (Double-Ended)',
    subtopics: ['Insert Front & Rear', 'Delete Front & Rear', 'Input-Restricted & Output-Restricted Deques'],
    learningObjectives: [
      'Perform insertions and deletions at BOTH FRONT and REAR in O(1).',
      'See how a Deque generalizes both Stack and Queue.',
    ],
    visualizerKind: 'queue',
    visualizerPreset: 'deque',
    estimatedMinutes: 10,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'A Deque (Double-Ended Queue) allows inserting and deleting elements from BOTH the front and the rear ends.',
      whyNeedIt:
        'Sliding-window maximum algorithms, work-stealing thread schedulers, and browser/undo buffers need fast O(1) operations at both ends.',
      realWorldAnalogy:
        'A deck of cards where you can draw or place a card from either the top or the bottom.',
      howItWorks: [
        'pushFront / popFront operate at FRONT.',
        'pushBack / popBack operate at REAR.',
        'Input-restricted deque inserts at 1 end, deletes at both; Output-restricted inserts at both, deletes at 1.',
      ],
      algorithmSteps: [
        'pushFront(x): front = (front - 1 + cap) % cap; arr[front] = x.',
        'pushBack(x): rear = (rear + 1) % cap; arr[rear] = x.',
        'popFront() and popBack() adjust front/rear similarly in O(1).',
      ],
      cppCode: `#include <iostream>
#include <deque>
using namespace std;

int main() {
    deque<int> dq;
    dq.push_back(20);
    dq.push_front(10);
    dq.push_back(30);
    cout << "Front=" << dq.front() << ", Back=" << dq.back() << endl;
    dq.pop_front();
    dq.pop_back();
    cout << "Remaining=" << dq.front() << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'push_back(20), push_front(10), push_back(30)',
        output: 'Front=10, Back=30, Remaining=20',
      },
      timeComplexity: {
        best: 'O(1)',
        average: 'O(1)',
        worst: 'O(1)',
        explanation: 'All four end operations run in constant time.',
      },
      spaceComplexity: {
        auxiliary: 'O(n)',
        explanation: 'Circular buffer or doubly-linked blocks store n elements.',
      },
      commonMistakes: [
        'Writing (front - 1) % cap in C++ when front == 0, which gives -1! Always write (front - 1 + cap) % cap.',
      ],
      importantObservations: [
        'A Deque can act as a Stack (use only pushBack/popBack) or a Queue (pushBack/popFront).',
      ],
      practiceQuestions: [
        {
          id: 'p-3-9',
          question: 'Why do we add + cap before % cap when decrementing front?',
          hint: 'How does C++ handle modulo on negative integers?',
          solution: 'In C++, (-1) % 5 evaluates to -1 instead of 4, which causes an out-of-bounds index.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-9',
          question: 'Which operations are supported in O(1) by a standard Deque?',
          options: [
            'Insert/Delete at Front only',
            'Insert/Delete at Rear only',
            'Insert/Delete at both Front and Rear',
            'Binary Search',
          ],
          correctIndex: 2,
          explanation: 'Double-ended queues support O(1) insertion and deletion at both ends.',
        },
      ],
    },
  },
];
