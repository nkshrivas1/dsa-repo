import {
  ExpressionVizState,
  QueueVizState,
  StackVizState,
  VisualizationStep,
} from '../../types/visualization';

export function generateStackDemoSteps(
  representation: 'array' | 'linked-list',
  ops: { type: 'push' | 'pop'; value?: number }[],
  capacity = 4
): VisualizationStep<StackVizState>[] {
  const stack: { id: string; value: number; address: string }[] = [];
  const addr = (i: number) => `0x3A${(10 + i * 8).toString(16).toUpperCase()}`;

  const snap = (
    title: string,
    explanation: string,
    codeLine: number,
    highlightTop = false,
    overflow = false,
    underflow = false,
    banner = ''
  ): VisualizationStep<StackVizState> => ({
    stepIndex: 0,
    title,
    explanation,
    codeLine,
    variables: {
      TOP: stack.length - 1,
      size: stack.length,
      capacity,
      topValue: stack.length ? stack[stack.length - 1].value : 'EMPTY',
    },
    state: {
      kind: 'stack',
      representation,
      items: stack.map((item, idx) => ({
        ...item,
        highlight: highlightTop && idx === stack.length - 1 ? 'new' : idx === stack.length - 1 ? 'active' : 'default',
      })),
      capacity,
      topIndex: stack.length - 1,
      overflow,
      underflow,
      banner,
    },
  });

  const steps: VisualizationStep<StackVizState>[] = [
    snap(
      'Initialize Stack',
      `Initialized empty ${representation === 'array' ? 'Array' : 'Linked-List'} Stack (capacity ${capacity}, TOP = -1).`,
      5,
      false,
      false,
      false,
      'TOP = -1 (Empty Stack)'
    ),
  ];

  ops.forEach((op, idx) => {
    if (op.type === 'push') {
      const v = op.value ?? 10 * (idx + 1);
      if (representation === 'array' && stack.length >= capacity) {
        steps.push(
          snap(
            `Push(${v}) -> Stack Overflow!`,
            `Cannot push ${v}: TOP (${stack.length - 1}) == capacity - 1 (${capacity - 1}). Stack Overflow prevented!`,
            7,
            false,
            true,
            false,
            `OVERFLOW on Push(${v})`
          )
        );
      } else {
        stack.push({ id: `st-${idx}-${v}`, value: v, address: addr(idx) });
        steps.push(
          snap(
            `Push(${v})`,
            `Incremented TOP to ${stack.length - 1} and placed ${v} on top of the stack.`,
            8,
            true,
            false,
            false,
            `Pushed ${v} | TOP = ${stack.length - 1}`
          )
        );
      }
    } else {
      if (stack.length === 0) {
        steps.push(
          snap(
            'Pop() -> Stack Underflow!',
            'Cannot pop: TOP == -1 (stack is empty). Stack Underflow!',
            11,
            false,
            false,
            true,
            'UNDERFLOW: Stack is Empty'
          )
        );
      } else {
        const popped = stack.pop()!;
        steps.push(
          snap(
            `Pop() -> ${popped.value}`,
            `Removed ${popped.value} from TOP and decremented TOP to ${stack.length - 1}.`,
            12,
            false,
            false,
            false,
            `Popped ${popped.value} | TOP = ${stack.length - 1}`
          )
        );
      }
    }
  });

  return steps.map((s, i) => ({ ...s, stepIndex: i }));
}

const prec = (op: string) => (op === '^' ? 3 : op === '*' || op === '/' ? 2 : op === '+' || op === '-' ? 1 : 0);

function tokenizeExpression(expr: string): string[] {
  const cleaned = expr.replace(/\s+/g, '');
  const tokens: string[] = [];
  let num = '';
  for (const ch of cleaned) {
    if (/[A-Za-z0-9]/.test(ch)) {
      num += ch;
    } else {
      if (num) {
        tokens.push(num);
        num = '';
      }
      tokens.push(ch);
    }
  }
  if (num) tokens.push(num);
  return tokens.length ? tokens : ['(', 'A', '+', 'B', ')', '*', 'C'];
}

export function generateExpressionConversionSteps(
  rawExpr: string,
  mode: 'infix-to-postfix' | 'infix-to-prefix'
): VisualizationStep<ExpressionVizState>[] {
  const rawTokens = tokenizeExpression(rawExpr);
  const tokens =
    mode === 'infix-to-prefix'
      ? [...rawTokens].reverse().map((t) => (t === '(' ? ')' : t === ')' ? '(' : t))
      : rawTokens;

  const stack: string[] = [];
  const output: string[] = [];
  const steps: VisualizationStep<ExpressionVizState>[] = [
    {
      stepIndex: 0,
      title: mode === 'infix-to-prefix' ? 'Reverse Expression for Prefix' : 'Start Infix -> Postfix Scan',
      explanation:
        mode === 'infix-to-prefix'
          ? `Reversed tokens (swapping parentheses): ${tokens.join(' ')}. Now scan with operator stack, then reverse output.`
          : `Scanning tokens left-to-right: ${tokens.join(' ')}.`,
      codeLine: 7,
      variables: { mode, tokenCount: tokens.length },
      state: {
        kind: 'expression',
        mode,
        tokens,
        currentTokenIndex: -1,
        stack: [],
        output: [],
        banner: `Input: ${rawExpr}`,
      },
    },
  ];

  tokens.forEach((tok, idx) => {
    if (/^[A-Za-z0-9]+$/.test(tok)) {
      output.push(tok);
      steps.push({
        stepIndex: steps.length,
        title: `Operand "${tok}" -> Output`,
        explanation: `Operands go straight to output: append "${tok}".`,
        codeLine: 9,
        variables: { token: tok, stackTop: stack[stack.length - 1] ?? 'EMPTY', output: output.join(' ') },
        state: {
          kind: 'expression',
          mode,
          tokens,
          currentTokenIndex: idx,
          stack: [...stack],
          output: [...output],
          banner: `Output += ${tok}`,
        },
      });
    } else if (tok === '(') {
      stack.push(tok);
      steps.push({
        stepIndex: steps.length,
        title: 'Push "(" onto Stack',
        explanation: 'Opening parenthesis "(" always pushes onto the operator stack.',
        codeLine: 10,
        variables: { token: tok, stack: stack.join(' ') },
        state: {
          kind: 'expression',
          mode,
          tokens,
          currentTokenIndex: idx,
          stack: [...stack],
          output: [...output],
          banner: 'Pushed "("',
        },
      });
    } else if (tok === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        output.push(stack.pop()!);
      }
      if (stack.length && stack[stack.length - 1] === '(') stack.pop();
      steps.push({
        stepIndex: steps.length,
        title: 'Match ")" -> Pop Until "("',
        explanation: 'Popped operators inside parentheses into output and discarded matching "(".',
        codeLine: 12,
        variables: { token: tok, output: output.join(' ') },
        state: {
          kind: 'expression',
          mode,
          tokens,
          currentTokenIndex: idx,
          stack: [...stack],
          output: [...output],
          banner: 'Closed "( ... )"',
        },
      });
    } else {
      const poppedOps: string[] = [];
      while (
        stack.length &&
        (mode === 'infix-to-postfix'
          ? prec(stack[stack.length - 1]) >= prec(tok)
          : prec(stack[stack.length - 1]) > prec(tok))
      ) {
        const p = stack.pop()!;
        output.push(p);
        poppedOps.push(p);
      }
      stack.push(tok);
      steps.push({
        stepIndex: steps.length,
        title: `Operator "${tok}" (prec=${prec(tok)})`,
        explanation: poppedOps.length
          ? `Popped higher/equal precedence [${poppedOps.join(', ')}] to output, then pushed "${tok}".`
          : `Stack top has lower precedence, so push "${tok}" onto stack.`,
        codeLine: 15,
        variables: { operator: tok, popped: poppedOps.join(',') || 'none', stack: stack.join(' ') },
        state: {
          kind: 'expression',
          mode,
          tokens,
          currentTokenIndex: idx,
          stack: [...stack],
          output: [...output],
          banner: `Pushed operator "${tok}"`,
        },
      });
    }
  });

  while (stack.length) {
    output.push(stack.pop()!);
  }
  const finalOut = mode === 'infix-to-prefix' ? [...output].reverse() : output;
  steps.push({
    stepIndex: steps.length,
    title: mode === 'infix-to-prefix' ? 'Reverse Output -> Final Prefix' : 'Pop Remaining Stack -> Final Postfix',
    explanation: `Conversion complete! Result: ${finalOut.join(' ')}`,
    codeLine: 19,
    variables: { result: finalOut.join(' ') },
    state: {
      kind: 'expression',
      mode,
      tokens,
      currentTokenIndex: tokens.length,
      stack: [],
      output: finalOut,
      result: finalOut.join(' '),
      banner: `${mode === 'infix-to-prefix' ? 'Prefix' : 'Postfix'}: ${finalOut.join(' ')}`,
    },
  });
  return steps;
}

export function generatePostfixEvalSteps(
  rawExpr: string,
  evalMode: 'postfix-eval' | 'prefix-eval' = 'postfix-eval'
): VisualizationStep<ExpressionVizState>[] {
  const parsed = rawExpr.trim().split(/\s+/).filter(Boolean);
  const safeTokens =
    evalMode === 'prefix-eval'
      ? (parsed.length ? [...parsed].reverse() : ['+', '*', '2', '3', '5'].reverse())
      : parsed.length
      ? parsed
      : ['5', '3', '2', '*', '+', '4', '-'];
  const stack: string[] = [];

  const steps: VisualizationStep<ExpressionVizState>[] = [
    {
      stepIndex: 0,
      title: evalMode === 'prefix-eval' ? 'Start Prefix Evaluation (Right-to-Left)' : 'Start Postfix Evaluation',
      explanation:
        evalMode === 'prefix-eval'
          ? `Scanning Prefix right-to-left: ${safeTokens.join(' ')}`
          : `Evaluating space-separated Postfix tokens: ${safeTokens.join(' ')}`,
      codeLine: 7,
      variables: { mode: evalMode, tokens: safeTokens.join(' ') },
      state: {
        kind: 'expression',
        mode: evalMode,
        tokens: safeTokens,
        currentTokenIndex: -1,
        stack: [],
        output: [],
        banner: `Evaluate (${evalMode === 'prefix-eval' ? 'Prefix R→L' : 'Postfix L→R'}): ${safeTokens.join(' ')}`,
      },
    },
  ];

  safeTokens.forEach((tok, idx) => {
    if (!Number.isNaN(Number(tok))) {
      stack.push(tok);
      steps.push({
        stepIndex: steps.length,
        title: `Push Operand ${tok}`,
        explanation: `Number ${tok} pushes directly onto the operand stack.`,
        codeLine: 9,
        variables: { token: tok, stack: stack.join(', ') },
        state: {
          kind: 'expression',
          mode: evalMode,
          tokens: safeTokens,
          currentTokenIndex: idx,
          stack: [...stack],
          output: [...stack],
          banner: `Push ${tok}`,
        },
      });
    } else if (['+', '-', '*', '/', '^'].includes(tok) && stack.length >= 2) {
      // For Postfix (L->R): first pop is op2, second is op1. For Prefix (R->L): first pop is op1, second is op2!
      const firstPop = Number(stack.pop());
      const secondPop = Number(stack.pop());
      const op1 = evalMode === 'prefix-eval' ? firstPop : secondPop;
      const op2 = evalMode === 'prefix-eval' ? secondPop : firstPop;
      let res = 0;
      if (tok === '+') res = op1 + op2;
      else if (tok === '-') res = op1 - op2;
      else if (tok === '*') res = op1 * op2;
      else if (tok === '/') res = op2 === 0 ? 0 : Math.trunc(op1 / op2);
      else if (tok === '^') res = Math.pow(op1, op2);
      stack.push(String(res));
      steps.push({
        stepIndex: steps.length,
        title: `Apply ${op1} ${tok} ${op2} = ${res}`,
        explanation: `Popped ${firstPop} and ${secondPop}. Computed ${op1} ${tok} ${op2} = ${res} and pushed back.`,
        codeLine: 11,
        variables: { op1, op2, operator: tok, result: res },
        state: {
          kind: 'expression',
          mode: evalMode,
          tokens: safeTokens,
          currentTokenIndex: idx,
          stack: [...stack],
          output: [`${op1} ${tok} ${op2} = ${res}`],
          result: res,
          banner: `${op1} ${tok} ${op2} = ${res}`,
        },
      });
    }
  });

  steps.push({
    stepIndex: steps.length,
    title: 'Evaluation Complete',
    explanation: `Final result on top of stack = ${stack[stack.length - 1] ?? 'N/A'}.`,
    codeLine: 18,
    variables: { finalResult: stack[stack.length - 1] ?? 'N/A' },
    state: {
      kind: 'expression',
      mode: evalMode,
      tokens: safeTokens,
      currentTokenIndex: safeTokens.length,
      stack: [...stack],
      output: [...stack],
      result: stack[stack.length - 1] ?? 'N/A',
      banner: `Final Answer = ${stack[stack.length - 1] ?? 'N/A'}`,
    },
  });
  return steps;
}

export function generateQueueDemoSteps(
  variant: QueueVizState['variant'],
  ops: { type: 'enqueue' | 'dequeue' | 'pushFront' | 'popBack'; value?: number; priority?: number }[],
  capacity = 5
): VisualizationStep<QueueVizState>[] {
  const items: { id: string; value: number; priority?: number; address: string }[] = [];
  const addr = (i: number) => `0x4B${(20 + i * 8).toString(16).toUpperCase()}`;

  const snap = (title: string, explanation: string, codeLine: number, hlIdx = -1, banner = ''): VisualizationStep<QueueVizState> => ({
    stepIndex: 0,
    title,
    explanation,
    codeLine,
    variables: {
      FRONT: items.length ? 0 : -1,
      REAR: items.length - 1,
      size: items.length,
      variant,
    },
    state: {
      kind: 'queue',
      variant,
      items: items.map((it, idx) => ({
        ...it,
        highlight: idx === hlIdx ? 'new' : idx === 0 ? 'active' : 'default',
      })),
      capacity,
      front: items.length ? 0 : -1,
      rear: items.length - 1,
      banner,
    },
  });

  const steps: VisualizationStep<QueueVizState>[] = [
    snap('Initialize Queue', `Empty ${variant} queue ready (capacity ${capacity}).`, 5, -1, 'Empty Queue'),
  ];

  ops.forEach((op, idx) => {
    if (op.type === 'enqueue') {
      const val = op.value ?? (idx + 1) * 10;
      const prio = op.priority ?? ((val % 9) + 1);
      if (variant !== 'linked-list' && items.length >= capacity) {
        steps.push(snap(`Enqueue(${val}) -> Full!`, 'Queue reached capacity! Overflow prevented.', 7, -1, 'QUEUE FULL'));
        return;
      }
      if (variant === 'priority') {
        items.push({ id: `q-${idx}`, value: val, priority: prio, address: addr(idx) });
        items.sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
        const newIdx = items.findIndex((x) => x.id === `q-${idx}`);
        steps.push(
          snap(
            `Enqueue(${val}, P=${prio})`,
            `Inserted ${val} with priority ${prio}; ordered highest-priority first at FRONT.`,
            8,
            newIdx,
            `Priority Enqueue ${val} (P=${prio})`
          )
        );
      } else {
        items.push({ id: `q-${idx}`, value: val, address: addr(idx) });
        steps.push(
          snap(
            `Enqueue(${val}) at REAR`,
            `Added ${val} at REAR (index ${items.length - 1}).`,
            8,
            items.length - 1,
            `Enqueued ${val} @ REAR`
          )
        );
      }
    } else if (op.type === 'pushFront') {
      const val = op.value ?? 99;
      if (items.length < capacity) {
        items.unshift({ id: `q-${idx}`, value: val, address: addr(idx) });
        steps.push(snap(`PushFront(${val})`, `Inserted ${val} directly at FRONT of Deque.`, 7, 0, `Deque PushFront ${val}`));
      }
    } else if (op.type === 'popBack') {
      const removed = items.pop();
      steps.push(
        snap(
          removed ? `PopBack() -> ${removed.value}` : 'PopBack() -> Empty',
          removed ? `Removed ${removed.value} from REAR of Deque.` : 'Deque is empty.',
          12,
          -1,
          removed ? `Popped ${removed.value} from REAR` : 'Empty'
        )
      );
    } else {
      if (items.length === 0) {
        steps.push(snap('Dequeue() -> Empty!', 'Queue is empty (Underflow).', 11, -1, 'QUEUE EMPTY'));
      } else {
        const frontItem = items.shift()!;
        steps.push(
          snap(
            `Dequeue() -> ${frontItem.value}`,
            `Removed ${frontItem.value} from FRONT. Next item becomes new FRONT.`,
            12,
            0,
            `Dequeued ${frontItem.value} from FRONT`
          )
        );
      }
    }
  });

  return steps.map((s, i) => ({ ...s, stepIndex: i }));
}
