import {
  AnyVizState,
  ArrayVizState,
  DpCellViz,
  DpVizState,
  LinkedListVizState,
  OopBoxViz,
  OopLinkViz,
  OopVizState,
  VisualizationStep,
} from '../../types/visualization';

function makeOopStep(
  stepIndex: number,
  title: string,
  explanation: string,
  codeLine: number,
  variables: Record<string, string | number>,
  boxes: OopBoxViz[],
  links: OopLinkViz[],
  banner: string
): VisualizationStep<OopVizState> {
  return {
    stepIndex,
    title,
    explanation,
    codeLine,
    variables,
    state: { kind: 'oop', boxes, links, banner },
  };
}

function makeDpStep(
  stepIndex: number,
  title: string,
  explanation: string,
  codeLine: number,
  variables: Record<string, string | number>,
  state: DpVizState
): VisualizationStep<DpVizState> {
  return { stepIndex, title, explanation, codeLine, variables, state };
}

function makeMemoryLayoutSteps(preset: string): VisualizationStep<AnyVizState>[] {
  if (preset === 'oop-struct-union-enum') {
    const mkCells = (mode: 'struct' | 'union' | 'enum'): DpCellViz[] => {
      if (mode === 'struct') {
        return [
          { row: 0, col: 0, value: 'id (4B)', highlight: 'active' },
          { row: 0, col: 1, value: 'grade (1B+3pad)', highlight: 'compare' },
          { row: 0, col: 2, value: 'gpa (8B)', highlight: 'new' },
          { row: 0, col: 3, value: 'Total: 16B', highlight: 'found' },
        ];
      }
      if (mode === 'union') {
        return [
          { row: 0, col: 0, value: 'SHARED 8B', highlight: 'swap' },
          { row: 0, col: 1, value: 'i / c / d overlay', highlight: 'warning' },
          { row: 0, col: 2, value: 'active: d', highlight: 'active' },
          { row: 0, col: 3, value: 'Total: 8B', highlight: 'found' },
        ];
      }
      return [
        { row: 0, col: 0, value: 'RED = 0', highlight: 'sorted' },
        { row: 0, col: 1, value: 'GREEN = 1', highlight: 'sorted' },
        { row: 0, col: 2, value: 'BLUE = 2', highlight: 'sorted' },
        { row: 0, col: 3, value: 'Named Ints', highlight: 'active' },
      ];
    };

    return [
      makeDpStep(0, 'Struct Layout (Separate Fields)', 'Each struct member occupies its own distinct offset; total size is sum + padding (16 bytes).', 6, { structSize: '16B', accessDefault: 'public' }, {
        kind: 'dp',
        variant: 'table-1d',
        rows: 1,
        cols: 4,
        colLabels: ['0..3', '4..7', '8..15', 'Size'],
        rowLabels: ['struct'],
        cells: mkCells('struct'),
        banner: 'struct: Separate memory slots for every member',
      }),
      makeDpStep(1, 'Union Layout (Shared Memory)', 'A union allocates only max(sizeof(members)) = 8 bytes; all members share base address 0x1000.', 11, { unionSize: '8B', activeField: 'double' }, {
        kind: 'dp',
        variant: 'table-1d',
        rows: 1,
        cols: 4,
        colLabels: ['Offset 0', 'Overlay', 'Current', 'Size'],
        rowLabels: ['union'],
        cells: mkCells('union'),
        banner: 'union: One shared buffer, one active member at a time',
      }),
      makeDpStep(2, 'Enum Constants', 'enum maps named symbolic states cleanly to integer constants (0, 1, 2...).', 14, { RED: 0, GREEN: 1, BLUE: 2 }, {
        kind: 'dp',
        variant: 'table-1d',
        rows: 1,
        cols: 4,
        colLabels: ['Const 0', 'Const 1', 'Const 2', 'Role'],
        rowLabels: ['enum'],
        cells: mkCells('enum'),
        banner: 'enum: Type-safe symbolic integral constants',
      }),
    ];
  }

  // oop-multidimensional-arrays (Row-major 2x3 matrix layout)
  const vals = [
    [10, 20, 30],
    [40, 50, 60],
  ];
  const cells: DpCellViz[] = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      cells.push({
        row: r,
        col: c,
        value: vals[r][c],
        highlight: r === 1 && c === 2 ? 'found' : r === 0 ? 'active' : 'compare',
      });
    }
  }
  return [
    makeDpStep(0, '2D Matrix Allocation', 'int mat[2][3] lays out Row 0 contiguously followed immediately by Row 1 in Row-Major order.', 5, { rows: 2, cols: 3, layout: 'Row-Major' }, {
      kind: 'dp',
      variant: 'table-2d',
      rows: 2,
      cols: 3,
      rowLabels: ['Row 0', 'Row 1'],
      colLabels: ['Col 0', 'Col 1', 'Col 2'],
      cells: cells.map((c) => ({ ...c, highlight: 'default' })),
      banner: '2D Array mat[2][3] in Contiguous Memory',
    }),
    makeDpStep(1, 'Access mat[1][2]', 'Address = Base + (1 * 3 + 2) * 4 = Base + 20 bytes -> value 60.', 10, { 'i': 1, 'j': 2, 'mat[1][2]': 60 }, {
      kind: 'dp',
      variant: 'table-2d',
      rows: 2,
      cols: 3,
      rowLabels: ['Row 0', 'Row 1'],
      colLabels: ['Col 0', 'Col 1', 'Col 2'],
      cells,
      dependencyCells: [[1, 0], [1, 1]],
      banner: 'Row-major offset: Base + (i * cols + j) * sizeof(int)',
    }),
  ];
}

function makeStlSequenceSteps(preset: string): VisualizationStep<AnyVizState>[] {
  if (preset === 'oop-stl-list') {
    const step1: VisualizationStep<LinkedListVizState> = {
      stepIndex: 0,
      title: 'std::list Doubly-Linked Nodes',
      explanation: 'Each std::list node lives separately on the heap with prev and next pointers.',
      codeLine: 6,
      variables: { size: 3, front: 10, back: 30 },
      state: {
        kind: 'linked-list',
        variant: 'doubly',
        headId: 'n1',
        tailId: 'n3',
        activeNodeId: 'n2',
        pointers: { begin: 'n1', end: 'n3' },
        nodes: [
          { id: 'n1', value: 10, address: '0x2100', nextAddress: '0x2480', prevAddress: null, highlight: 'default' },
          { id: 'n2', value: 20, address: '0x2480', nextAddress: '0x2910', prevAddress: '0x2100', highlight: 'active' },
          { id: 'n3', value: 30, address: '0x2910', nextAddress: null, prevAddress: '0x2480', highlight: 'default' },
        ],
        banner: 'std::list: Non-contiguous doubly-linked nodes',
      },
    };
    const step2: VisualizationStep<LinkedListVizState> = {
      stepIndex: 1,
      title: 'O(1) Middle Insert & Splice',
      explanation: 'Inserting 15 before 20 only rewires 4 adjacent pointers without shifting elements.',
      codeLine: 9,
      variables: { inserted: 15, complexity: 'O(1)' },
      state: {
        kind: 'linked-list',
        variant: 'doubly',
        headId: 'n1',
        tailId: 'n3',
        activeNodeId: 'nx',
        pointers: { begin: 'n1', it: 'nx' },
        nodes: [
          { id: 'n1', value: 10, address: '0x2100', nextAddress: '0x2A00', prevAddress: null, highlight: 'compare' },
          { id: 'nx', value: 15, address: '0x2A00', nextAddress: '0x2480', prevAddress: '0x2100', highlight: 'new' },
          { id: 'n2', value: 20, address: '0x2480', nextAddress: '0x2910', prevAddress: '0x2A00', highlight: 'compare' },
          { id: 'n3', value: 30, address: '0x2910', nextAddress: null, prevAddress: '0x2480', highlight: 'default' },
        ],
        banner: 'Inserted 15 in O(1) without memory reallocation',
      },
    };
    return [step1, step2];
  }

  // std::vector growth / pointer arithmetic / string buffer using ArrayVizState
  if (preset === 'oop-pointer-arithmetic') {
    const arr = [14, 27, 35, 42];
    return [0, 1, 2, 3].map((idx) => ({
      stepIndex: idx,
      title: `Pointer Step p + ${idx}`,
      explanation: `p + ${idx} advances by ${idx} * sizeof(int) = ${idx * 4} bytes to address 0x${(0x1000 + idx * 4).toString(16)}, reading ${arr[idx]}.`,
      codeLine: 8 + idx,
      variables: { offset: idx, address: `0x${(0x1000 + idx * 4).toString(16)}`, '*ptr': arr[idx] },
      state: {
        kind: 'array',
        showMemoryAddresses: true,
        pointers: { p: idx },
        items: arr.map((v, i) => ({
          id: `pa-${i}`,
          value: v,
          index: i,
          address: `0x${(0x1000 + i * 4).toString(16)}`,
          highlight: i === idx ? 'active' : i < idx ? 'sorted' : 'default',
        })),
        banner: `Scaled Pointer Arithmetic: p + ${idx} (+${idx * 4} bytes)`,
      } as ArrayVizState,
    }));
  }

  // std::vector reallocation
  return [
    {
      stepIndex: 0,
      title: 'Vector Initial Capacity = 2',
      explanation: 'std::vector allocates a contiguous block for 2 ints: size=2, capacity=2.',
      codeLine: 6,
      variables: { size: 2, capacity: 2 },
      state: {
        kind: 'array',
        showMemoryAddresses: true,
        items: [
          { id: 'v0', value: 10, index: 0, address: '0x3000', highlight: 'active' },
          { id: 'v1', value: 20, index: 1, address: '0x3004', highlight: 'active' },
        ],
        banner: 'std::vector: [10, 20] (size=2, cap=2)',
      },
    },
    {
      stepIndex: 1,
      title: 'push_back(30) Triggers 2x Reallocation',
      explanation: 'Capacity doubles to 4 at new heap block 0x5000, elements 10 & 20 move, and 30 is appended.',
      codeLine: 8,
      variables: { size: 3, capacity: 4, block: '0x5000' },
      state: {
        kind: 'array',
        showMemoryAddresses: true,
        pointers: { back: 2 },
        items: [
          { id: 'v0b', value: 10, index: 0, address: '0x5000', highlight: 'sorted' },
          { id: 'v1b', value: 20, index: 1, address: '0x5004', highlight: 'sorted' },
          { id: 'v2b', value: 30, index: 2, address: '0x5008', highlight: 'new' },
          { id: 'v3b', value: '_', index: 3, address: '0x500c', highlight: 'eliminated' },
        ],
        banner: 'Reallocated at 0x5000: capacity doubled 2 -> 4 (amortized O(1))',
      },
    },
  ];
}

export function generateOopSteps(topicId: string): VisualizationStep<AnyVizState>[] {
  // Specialized 2D Grid / Memory / List / Array layouts where most accurate
  if (topicId === 'oop-struct-union-enum-class') return makeMemoryLayoutSteps('oop-struct-union-enum');
  if (topicId === 'oop-multidimensional-arrays') return makeMemoryLayoutSteps('oop-multidimensional-arrays');
  if (topicId === 'oop-pointer-arithmetic') return makeStlSequenceSteps('oop-pointer-arithmetic');
  if (topicId === 'oop-stl-list') return makeStlSequenceSteps('oop-stl-list');
  if (topicId === 'oop-stl-vector') return makeStlSequenceSteps('oop-stl-vector');

  // Module 1: Paradigm / Streams / Classes / Objects / Access / Inline / Static
  if (topicId === 'oop-intro-concepts' || topicId === 'oop-procedural-vs-oop') {
    return [
      makeOopStep(0, 'Procedural Global Data', 'Procedural code exposes global state directly to multiple independent functions.', 3, { paradigm: 'Procedural' }, [
        { id: 'g', label: 'Global State', kind: 'class', subtitle: 'Shared globally', x: -2.2, y: 0, highlight: 'warning', members: [{ name: 'balance', visibility: 'public', value: '500' }, { name: 'owner', visibility: 'public', value: '"Asha"' }] },
        { id: 'fn', label: 'deposit() / withdraw()', kind: 'template', subtitle: 'Loose functions', x: 2.2, y: 0, highlight: 'compare', members: [{ name: 'directMutation', visibility: 'public', value: 'unrestricted' }] },
      ], [{ id: 'l1', from: 'fn', to: 'g', kind: 'calls', label: 'mutates directly', highlight: 'warning' }], 'Procedural: Data & Functions Separated'),
      makeOopStep(1, 'OOP Encapsulated Object', 'OOP binds private data and public methods together inside a single cohesive Account object.', 8, { paradigm: 'OOP', objects: 2 }, [
        { id: 'cls', label: 'Account (Blueprint)', kind: 'class', subtitle: '0 bytes schema', x: -2.6, y: 0, highlight: 'active', members: [{ name: 'balance', visibility: 'private', value: 'double' }, { name: 'deposit(amt)', visibility: 'public' }] },
        { id: 'obj1', label: 'acc1 (Object)', kind: 'object', subtitle: 'Independent State', x: 1.8, y: 0.7, highlight: 'found', address: '0x1000', members: [{ name: 'balance', visibility: 'private', value: '500' }] },
        { id: 'obj2', label: 'acc2 (Object)', kind: 'object', subtitle: 'Independent State', x: 1.8, y: -1.1, highlight: 'found', address: '0x1020', members: [{ name: 'balance', visibility: 'private', value: '1200' }] },
      ], [
        { id: 'l2', from: 'cls', to: 'obj1', kind: 'owns', label: 'instantiates', highlight: 'found' },
        { id: 'l3', from: 'cls', to: 'obj2', kind: 'owns', label: 'instantiates', highlight: 'found' },
      ], 'OOP: Data + Methods Bundled Safely'),
    ];
  }

  if (topicId === 'oop-cin-cout-streams' || topicId === 'oop-manipulators') {
    return [
      makeOopStep(0, 'Input Stream Extraction (cin)', 'cin extracts formatted tokens from keyboard buffer into program variables.', 6, { stream: 'istream', op: '>>' }, [
        { id: 'kb', label: 'stdin Buffer', kind: 'template', subtitle: 'Keyboard Queue', x: -3.1, y: 0, highlight: 'compare', members: [{ name: 'token 1', visibility: 'public', value: '"Asha"' }, { name: 'token 2', visibility: 'public', value: '95' }] },
        { id: 'var', label: 'Program Variables', kind: 'object', subtitle: 'Stack Frame', x: 0, y: 0, highlight: 'active', address: 'main()', members: [{ name: 'name', visibility: 'public', value: '"Asha"' }, { name: 'score', visibility: 'public', value: '95' }] },
        { id: 'out', label: 'cout Buffer', kind: 'class', subtitle: 'ostream + iomanip', x: 3.1, y: 0, highlight: 'default', members: [{ name: 'setw(8)', visibility: 'public', value: '"    Asha"' }, { name: 'endl', visibility: 'public', value: 'flush \\n' }] },
      ], [{ id: 'f1', from: 'kb', to: 'var', kind: 'calls', label: 'cin >>', highlight: 'active' }], 'Stream Extraction: stdin -> variables'),
      makeOopStep(1, 'Output Stream Insertion (cout)', 'cout inserts formatted text and manipulators into stdout and flushes the buffer.', 8, { stream: 'ostream', op: '<<' }, [
        { id: 'kb', label: 'stdin Buffer', kind: 'template', x: -3.1, y: 0, highlight: 'default', members: [{ name: 'status', visibility: 'public', value: 'consumed' }] },
        { id: 'var', label: 'Program Variables', kind: 'object', x: 0, y: 0, highlight: 'sorted', address: 'main()', members: [{ name: 'name', visibility: 'public', value: '"Asha"' }, { name: 'score', visibility: 'public', value: '95' }] },
        { id: 'out', label: 'stdout Console', kind: 'class', subtitle: 'Formatted Output', x: 3.1, y: 0, highlight: 'found', members: [{ name: 'line', visibility: 'public', value: '"Asha | 95.00"' }] },
      ], [{ id: 'f2', from: 'var', to: 'out', kind: 'calls', label: 'cout <<', highlight: 'found' }], 'Stream Insertion: variables -> stdout'),
    ];
  }

  if (topicId === 'oop-creating-classes' || topicId === 'oop-class-objects' || topicId === 'oop-accessing-members' || topicId === 'oop-inline-member-functions') {
    return [
      makeOopStep(0, 'Class Blueprint Defined', 'Class Car defines member fields and methods; zero object RAM is allocated until instantiation.', 5, { sizeofClass: 'blueprint', objects: 0 }, [
        { id: 'bp', label: 'class Car', kind: 'class', subtitle: 'Blueprint Only', x: 0, y: 0, highlight: 'pivot', members: [{ name: 'speed', visibility: 'private', value: 'int' }, { name: 'id', visibility: 'protected', value: 'int' }, { name: 'accelerate()', visibility: 'public' }] },
      ], [], 'Blueprint Defined: No Instance Memory Yet'),
      makeOopStep(1, 'Instantiate Objects c1 & c2', 'Each object allocates separate instance memory on the stack (c1 @ 0x1000, c2 @ 0x1010).', 14, { c1_speed: 60, c2_speed: 90 }, [
        { id: 'bp', label: 'class Car', kind: 'class', subtitle: 'Shared Code Section', x: -2.8, y: 0, highlight: 'default', members: [{ name: 'accelerate()', visibility: 'public', value: 'text seg' }] },
        { id: 'c1', label: 'Car c1', kind: 'object', subtitle: 'Instance 1', x: 1.9, y: 0.9, highlight: 'new', address: '0x1000', members: [{ name: 'speed', visibility: 'private', value: '60' }, { name: 'id', visibility: 'protected', value: '1' }] },
        { id: 'c2', label: 'Car c2', kind: 'object', subtitle: 'Instance 2', x: 1.9, y: -1.1, highlight: 'active', address: '0x1010', members: [{ name: 'speed', visibility: 'private', value: '90' }, { name: 'id', visibility: 'protected', value: '2' }] },
      ], [
        { id: 'l1', from: 'bp', to: 'c1', kind: 'owns', label: 'c1.accelerate()', highlight: 'active' },
        { id: 'l2', from: 'bp', to: 'c2', kind: 'owns', label: 'c2.accelerate()', highlight: 'active' },
      ], 'Multiple Objects Share Class Methods, Own Separate Data'),
      makeOopStep(2, 'Access Control Verification', 'main() calls public accelerate() cleanly; direct access to private speed is blocked by compiler.', 16, { publicAccess: 'allowed', privateDirect: 'blocked' }, [
        { id: 'main', label: 'main()', kind: 'template', x: -2.6, y: 0, highlight: 'active', members: [{ name: 'c1.accelerate()', visibility: 'public', value: 'OK' }, { name: 'c1.speed', visibility: 'private', value: 'ERROR' }] },
        { id: 'c1', label: 'Car c1', kind: 'object', x: 1.8, y: 0, highlight: 'found', address: '0x1000', members: [{ name: 'speed', visibility: 'private', value: '80' }, { name: 'accelerate()', visibility: 'public' }] },
      ], [{ id: 'l3', from: 'main', to: 'c1', kind: 'calls', label: 'public gate', highlight: 'found' }], 'Encapsulation Enforced at Compile Time'),
    ];
  }

  if (topicId === 'oop-static-members') {
    return [
      makeOopStep(0, 'Shared Static Memory', 'Static data member count belongs to the class once, not duplicated inside each object.', 6, { 'Counter::count': 2, objects: 2 }, [
        { id: 'st', label: 'Static Segment', kind: 'vtable', subtitle: 'One copy per class', x: 0, y: 1.4, highlight: 'pivot', address: '0x0800 (global)', members: [{ name: 'Counter::count', visibility: 'private', isStatic: true, value: '2' }, { name: 'getCount()', visibility: 'public', isStatic: true }] },
        { id: 'a', label: 'Object a', kind: 'object', x: -2.2, y: -1.0, highlight: 'active', address: '0x1000', members: [{ name: 'id', visibility: 'public', value: '1' }] },
        { id: 'b', label: 'Object b', kind: 'object', x: 2.2, y: -1.0, highlight: 'active', address: '0x1008', members: [{ name: 'id', visibility: 'public', value: '2' }] },
      ], [
        { id: 's1', from: 'a', to: 'st', kind: 'vptr', label: 'increments', highlight: 'active' },
        { id: 's2', from: 'b', to: 'st', kind: 'vptr', label: 'increments', highlight: 'active' },
      ], 'Static Member Shared Across All Objects'),
    ];
  }

  // Module 2: Functions, Overloading, Scope, Friend, References, Call Mechanisms, Recursion
  if (topicId === 'oop-friend-class-function') {
    return [
      makeOopStep(0, 'Private Access Barrier', 'Regular non-member functions cannot inspect Box::secretWidth directly.', 4, { friendGranted: 'pending' }, [
        { id: 'box', label: 'class Box', kind: 'class', x: -2.2, y: 0, highlight: 'warning', members: [{ name: 'width', visibility: 'private', value: '15' }, { name: 'friend showWidth()', visibility: 'public' }] },
        { id: 'ext', label: 'showWidth(Box&)', kind: 'template', x: 2.2, y: 0, highlight: 'active', members: [{ name: 'access', visibility: 'public', value: 'friend key' }] },
      ], [{ id: 'fr', from: 'ext', to: 'box', kind: 'friend', label: 'friend access', highlight: 'found' }], 'Friend Function Accesses Private Members Directly'),
    ];
  }

  if (topicId === 'oop-call-mechanisms' || topicId === 'oop-reference-variables' || topicId === 'oop-pointer-vs-reference') {
    return [
      makeOopStep(0, 'Call by Value (Copies Value)', 'byVal receives an independent copy at 0x2004; caller x at 0x1000 stays 10.', 4, { caller_x: 10, param_v: 99 }, [
        { id: 'caller', label: 'main::x', kind: 'object', x: -2.4, y: 0, highlight: 'default', address: '0x1000', members: [{ name: 'x', visibility: 'public', value: '10 (unchanged)' }] },
        { id: 'val', label: 'byVal(int v)', kind: 'template', x: 2.2, y: 0, highlight: 'compare', address: '0x2004', members: [{ name: 'v (copy)', visibility: 'public', value: '99' }] },
      ], [{ id: 'c1', from: 'caller', to: 'val', kind: 'calls', label: 'copies 10', highlight: 'compare' }], 'Call by Value: Copy Only, Caller Safe'),
      makeOopStep(1, 'Call by Address vs Call by Reference', 'Pointer *p stores 0x1000; Reference &r aliases 0x1000 directly — both mutate caller x to 99.', 10, { caller_x: 99, '*p': 99, '&r': 99 }, [
        { id: 'caller', label: 'main::x', kind: 'object', x: 0, y: 0, highlight: 'found', address: '0x1000', members: [{ name: 'x (mutated!)', visibility: 'public', value: '99' }] },
        { id: 'ptr', label: 'int* p', kind: 'smart-ptr', x: -2.8, y: -1.1, highlight: 'active', address: '0x2010', members: [{ name: 'addr held', visibility: 'public', value: '0x1000' }] },
        { id: 'ref', label: 'int& r (alias)', kind: 'class', x: 2.8, y: -1.1, highlight: 'found', address: 'alias -> 0x1000', members: [{ name: 'same slot', visibility: 'public', value: '99' }] },
      ], [
        { id: 'p1', from: 'ptr', to: 'caller', kind: 'vptr', label: '*p =', highlight: 'active' },
        { id: 'r1', from: 'ref', to: 'caller', kind: 'owns', label: 'alias', highlight: 'found' },
      ], 'Address (*p) & Reference (&r) Mutate Original Variable'),
    ];
  }

  // Module 3: Pointers, this Pointer, Pitfalls
  if (topicId === 'oop-void-pointer' || topicId === 'oop-pointer-to-pointer' || topicId === 'oop-pointer-pitfalls' || topicId === 'oop-pointer-to-data-member' || topicId === 'oop-pointer-to-objects' || topicId === 'oop-this-pointer' || topicId === 'oop-array-of-objects' || topicId === 'oop-classes-with-pointers') {
    if (topicId === 'oop-pointer-pitfalls') {
      return [
        makeOopStep(0, 'Safe vs Unsafe Pointer States', 'Contrast nullptr (safe empty), Uninitialized Wild (hazard), and Dangling (freed heap).', 5, { safeInit: 'nullptr', freedReset: 'p = nullptr' }, [
          { id: 'n', label: 'Null Pointer', kind: 'class', x: -3.0, y: 0, highlight: 'sorted', members: [{ name: 'int* p', visibility: 'public', value: 'nullptr (0x0)' }, { name: 'check', visibility: 'public', value: 'if (p != nullptr)' }] },
          { id: 'w', label: 'Wild Pointer (Unsafe)', kind: 'object', x: 0, y: 0, highlight: 'warning', members: [{ name: 'int* raw', visibility: 'private', value: 'garbage addr!' }, { name: 'fix', visibility: 'public', value: 'Always init' }] },
          { id: 'd', label: 'Dangling -> Reset Safe', kind: 'smart-ptr', x: 3.0, y: 0, highlight: 'active', members: [{ name: 'after delete', visibility: 'private', value: 'p = nullptr;' }] },
        ], [{ id: 'dl', from: 'w', to: 'd', kind: 'calls', label: 'safe guard', highlight: 'active' }], 'Initialize Pointers to nullptr & Reset After delete'),
      ];
    }

    return [
      makeOopStep(0, 'Pointer & Memory Indirection', 'Pointer stores memory address; -> dereferences object members; this points to current object.', 7, { 'objAddr': '0x1000', 'ptr': '0x1000' }, [
        { id: 'pp', label: 'Pointer / Caller', kind: 'smart-ptr', x: -2.6, y: 0, highlight: 'active', address: '0x2000', members: [{ name: 'ptr / this', visibility: 'public', value: '0x1000' }] },
        { id: 'obj', label: 'Target Memory Block', kind: 'object', x: 1.9, y: 0, highlight: 'found', address: '0x1000', members: [{ name: 'data', visibility: 'private', value: '42' }, { name: 'tag', visibility: 'public', value: '"NodeA"' }] },
      ], [{ id: 'pt', from: 'pp', to: 'obj', kind: 'vptr', label: 'points to 0x1000', highlight: 'found' }], 'Pointer Indirection to Object Address 0x1000'),
    ];
  }

  // Module 4: File Handling
  if (topicId.startsWith('oop-file') || topicId.includes('file-ops')) {
    return [
      makeOopStep(0, 'Open File Stream (ios::out / ios::binary)', 'ofstream opens file handle and checks is_open() status before writing.', 6, { mode: 'out|binary', is_open: 1, cursor: 0 }, [
        { id: 'mem', label: 'C++ Object / Buffer', kind: 'object', x: -3.0, y: 0, highlight: 'active', members: [{ name: 'id', visibility: 'public', value: '101' }, { name: 'name', visibility: 'public', value: '"Kiran"' }] },
        { id: 'strm', label: 'fstream Channel', kind: 'smart-ptr', x: 0, y: 0, highlight: 'compare', members: [{ name: 'good()', visibility: 'public', value: 'true' }, { name: 'put pos', visibility: 'public', value: 'byte 0' }] },
        { id: 'disk', label: 'records.dat (Disk)', kind: 'vtable', x: 3.0, y: 0, highlight: 'default', members: [{ name: 'Rec 0 (0..31)', visibility: 'public', value: 'empty' }, { name: 'Rec 1 (32..63)', visibility: 'public', value: 'empty' }] },
      ], [{ id: 'wr', from: 'mem', to: 'strm', kind: 'calls', label: 'write()', highlight: 'active' }, { id: 'wr2', from: 'strm', to: 'disk', kind: 'owns', label: 'flush bytes', highlight: 'active' }], 'Stream Opened: Writing Records to Disk'),
      makeOopStep(1, 'Random Access with seekg / seekp', 'seekp(32, ios::beg) moves the file pointer directly to Record 1 and closes cleanly.', 12, { seekOffset: 32, closed: 1 }, [
        { id: 'mem', label: 'C++ Object / Buffer', kind: 'object', x: -3.0, y: 0, highlight: 'sorted', members: [{ name: 'id', visibility: 'public', value: '101' }, { name: 'name', visibility: 'public', value: '"Kiran"' }] },
        { id: 'strm', label: 'fstream Channel', kind: 'smart-ptr', x: 0, y: 0, highlight: 'found', members: [{ name: 'seekg/seekp', visibility: 'public', value: 'byte 32' }, { name: 'close()', visibility: 'public', value: 'flushed' }] },
        { id: 'disk', label: 'records.dat (Disk)', kind: 'vtable', x: 3.0, y: 0, highlight: 'found', members: [{ name: 'Rec 0 (0..31)', visibility: 'public', value: '101 Kiran' }, { name: 'Rec 1 (32..63)', visibility: 'public', value: 'seek target' }] },
      ], [{ id: 'rd', from: 'disk', to: 'strm', kind: 'vptr', label: 'seekg(32)', highlight: 'found' }], 'Random Access Seek & Safe Stream Close'),
    ];
  }

  // Module 5: Constructors, Destructors & Shallow vs Deep Copy
  if (topicId === 'oop-copy-constructor' || topicId === 'oop-manager-functions' || topicId === 'oop-default-constructor' || topicId === 'oop-default-arg-constructor' || topicId === 'oop-destructor' || topicId === 'oop-parameterized-constructor' || topicId === 'oop-initializer-lists') {
    return [
      makeOopStep(0, 'Constructor Initialization', 'Object obj1 constructs heap buffer 0x4000 (Initializer list initializes const/members directly).', 6, { stage: 'Constructor', buffer: '0x4000' }, [
        { id: 'o1', label: 'obj1 (Original)', kind: 'object', x: -2.4, y: 0.7, highlight: 'new', address: '0x1000', members: [{ name: 'size', visibility: 'private', value: '3' }, { name: 'data*', visibility: 'private', value: '0x4000' }] },
        { id: 'h1', label: 'Heap Array #1', kind: 'smart-ptr', x: 2.0, y: 0.7, highlight: 'active', address: '0x4000', members: [{ name: '[0..2]', visibility: 'public', value: '[10, 20, 30]' }] },
      ], [{ id: 'p1', from: 'o1', to: 'h1', kind: 'owns', label: 'owns 0x4000', highlight: 'new' }], 'Constructed obj1 -> Heap 0x4000'),
      makeOopStep(1, 'Deep Copy Constructor (Safe Independence)', 'Deep Copy Constructor allocates fresh Heap 0x5200 so ~obj1 never frees obj2 data.', 12, { stage: 'Deep Copy', 'obj1.data': '0x4000', 'obj2.data': '0x5200' }, [
        { id: 'o1', label: 'obj1 (Original)', kind: 'object', x: -2.4, y: 1.0, highlight: 'sorted', address: '0x1000', members: [{ name: 'data*', visibility: 'private', value: '0x4000' }] },
        { id: 'h1', label: 'Heap Array #1', kind: 'smart-ptr', x: 2.0, y: 1.0, highlight: 'sorted', address: '0x4000', members: [{ name: '[0..2]', visibility: 'public', value: '[10, 20, 30]' }] },
        { id: 'o2', label: 'obj2 (Deep Copy)', kind: 'object', x: -2.4, y: -1.1, highlight: 'found', address: '0x1020', members: [{ name: 'data*', visibility: 'private', value: '0x5200' }] },
        { id: 'h2', label: 'Heap Array #2 (Clone)', kind: 'smart-ptr', x: 2.0, y: -1.1, highlight: 'found', address: '0x5200', members: [{ name: '[0..2]', visibility: 'public', value: '[10, 20, 30]' }] },
      ], [
        { id: 'p1', from: 'o1', to: 'h1', kind: 'owns', label: '0x4000', highlight: 'sorted' },
        { id: 'p2', from: 'o2', to: 'h2', kind: 'owns', label: 'cloned 0x5200', highlight: 'found' },
      ], 'Deep Copy Allocates Separate Heap Ownership'),
      makeOopStep(2, 'Destructor LIFO Cleanup (~obj2 then ~obj1)', 'When scope exits, destructors run in reverse creation order freeing 0x5200 and 0x4000 cleanly.', 18, { order: '~obj2 -> ~obj1', leakedBytes: 0 }, [
        { id: 'o2', label: '~obj2 Destroyed First', kind: 'object', x: -1.8, y: 0, highlight: 'deleted', address: 'freed 0x5200', members: [{ name: 'status', visibility: 'public', value: 'cleaned' }] },
        { id: 'o1', label: '~obj1 Destroyed Second', kind: 'object', x: 1.8, y: 0, highlight: 'deleted', address: 'freed 0x4000', members: [{ name: 'status', visibility: 'public', value: 'cleaned' }] },
      ], [{ id: 'dt', from: 'o2', to: 'o1', kind: 'calls', label: 'LIFO order', highlight: 'deleted' }], 'Reverse Destruction Order Prevented Memory Leaks'),
    ];
  }

  // Module 6: Operator Overloading & Type Conversions
  if (topicId.startsWith('oop-operator') || topicId === 'oop-unary-operator-overloading' || topicId === 'oop-binary-operator-overloading' || topicId === 'oop-type-conversions') {
    return [
      makeOopStep(0, 'Syntactic Sugar -> Operator Call', 'Expression c1 + c2 translates to c1.operator+(c2) or operator+(c1, c2); int->Class calls conversion ctor.', 7, { expression: 'c1 + c2', mappedCall: 'c1.operator+(c2)' }, [
        { id: 'a', label: 'c1 (Operand 1)', kind: 'object', x: -2.8, y: 0.7, highlight: 'active', members: [{ name: 'real', visibility: 'private', value: '3' }, { name: 'imag', visibility: 'private', value: '4' }] },
        { id: 'b', label: 'c2 (Operand 2)', kind: 'object', x: -2.8, y: -1.1, highlight: 'compare', members: [{ name: 'real', visibility: 'private', value: '1' }, { name: 'imag', visibility: 'private', value: '2' }] },
        { id: 'res', label: 'Result Complex', kind: 'object', x: 2.2, y: 0, highlight: 'found', members: [{ name: 'real', visibility: 'private', value: '4' }, { name: 'imag', visibility: 'private', value: '6' }, { name: 'op+()', visibility: 'public' }] },
      ], [
        { id: 'op1', from: 'a', to: 'res', kind: 'calls', label: 'operator+(c2)', highlight: 'found' },
        { id: 'op2', from: 'b', to: 'res', kind: 'calls', label: 'arg', highlight: 'compare' },
      ], 'Operator Overloading Maps Syntax to Member Functions'),
    ];
  }

  // Module 7: Inheritance & Diamond Virtual Base & Composition
  if (topicId === 'oop-virtual-base-class' || topicId === 'oop-inheritance-ambiguity' || topicId === 'oop-multiple-inheritance') {
    return [
      makeOopStep(0, 'Diamond Ambiguity Hazard', 'Without virtual inheritance, AllInOne receives TWO copies of Device::id — Device:: calls are ambiguous!', 5, { virtualBase: 'false', deviceCopies: 2 }, [
        { id: 'd1', label: 'Device (Copy #1)', kind: 'class', x: -2.0, y: 1.5, highlight: 'warning', members: [{ name: 'id', visibility: 'protected', value: '101' }] },
        { id: 'd2', label: 'Device (Copy #2)', kind: 'class', x: 2.0, y: 1.5, highlight: 'warning', members: [{ name: 'id', visibility: 'protected', value: '101' }] },
        { id: 'pr', label: 'Printer', kind: 'class', x: -2.0, y: -0.2, highlight: 'active', members: [{ name: 'print()', visibility: 'public' }] },
        { id: 'sc', label: 'Scanner', kind: 'class', x: 2.0, y: -0.2, highlight: 'active', members: [{ name: 'scan()', visibility: 'public' }] },
        { id: 'aio', label: 'AllInOne (Ambiguous)', kind: 'object', x: 0, y: -1.9, highlight: 'warning', members: [{ name: 'id', visibility: 'protected', value: 'ERROR: 2 copies' }] },
      ], [
        { id: 'i1', from: 'pr', to: 'd1', kind: 'inherits', highlight: 'warning' },
        { id: 'i2', from: 'sc', to: 'd2', kind: 'inherits', highlight: 'warning' },
        { id: 'i3', from: 'aio', to: 'pr', kind: 'inherits', highlight: 'warning' },
        { id: 'i4', from: 'aio', to: 'sc', kind: 'inherits', highlight: 'warning' },
      ], 'Diamond Problem: Duplicate Base Subobjects'),
      makeOopStep(1, 'Resolved with virtual Base Class', 'virtual public Device shares ONE single Device subobject across Printer, Scanner, and AllInOne.', 9, { virtualBase: 'true', deviceCopies: 1 }, [
        { id: 'base', label: 'virtual Device (Single)', kind: 'vtable', x: 0, y: 1.6, highlight: 'found', members: [{ name: 'id', visibility: 'protected', value: '101 (unique)' }] },
        { id: 'pr', label: 'Printer : virtual Device', kind: 'class', x: -2.3, y: -0.1, highlight: 'sorted', members: [{ name: 'print()', visibility: 'public' }] },
        { id: 'sc', label: 'Scanner : virtual Device', kind: 'class', x: 2.3, y: -0.1, highlight: 'sorted', members: [{ name: 'scan()', visibility: 'public' }] },
        { id: 'aio', label: 'AllInOne', kind: 'object', x: 0, y: -1.8, highlight: 'found', members: [{ name: 'all()', visibility: 'public', value: 'aio.id == 101' }] },
      ], [
        { id: 'v1', from: 'pr', to: 'base', kind: 'vptr', label: 'virtual', highlight: 'found' },
        { id: 'v2', from: 'sc', to: 'base', kind: 'vptr', label: 'virtual', highlight: 'found' },
        { id: 'v3', from: 'aio', to: 'pr', kind: 'inherits', highlight: 'sorted' },
        { id: 'v4', from: 'aio', to: 'sc', kind: 'inherits', highlight: 'sorted' },
      ], 'Diamond Resolved: Single Shared Virtual Base Subobject'),
    ];
  }

  if (topicId.includes('inheritance') || topicId === 'oop-derived-base-class' || topicId === 'oop-function-overriding' || topicId === 'oop-ctor-dtor-order' || topicId === 'oop-aggregation-composition') {
    return [
      makeOopStep(0, 'Base -> Derived Construction Order', 'Base constructor runs FIRST to prepare inherited state, then Derived initializes its own fields.', 6, { ctorOrder: 'Base -> Derived', visibility: 'public/protected' }, [
        { id: 'base', label: 'Base Class', kind: 'class', subtitle: 'Constructed 1st', x: 0, y: 1.3, highlight: 'active', members: [{ name: 'baseId', visibility: 'protected', value: '10' }, { name: 'show()', visibility: 'public' }] },
        { id: 'der', label: 'Derived Class', kind: 'object', subtitle: 'Constructed 2nd', x: 0, y: -1.1, highlight: 'found', members: [{ name: 'derivedVal', visibility: 'private', value: '50' }, { name: 'show() override', visibility: 'public' }] },
      ], [{ id: 'inh', from: 'der', to: 'base', kind: 'inherits', label: 'inherits / is-a', highlight: 'found' }], 'Inheritance Hierarchy: Base Built Before Derived'),
    ];
  }

  // Module 8: Dynamic Memory, Virtual Functions, Vtable, Abstract Classes, Self-Referential
  if (topicId === 'oop-virtual-functions' || topicId === 'oop-runtime-polymorphism' || topicId === 'oop-early-late-binding' || topicId === 'oop-virtual-destructors' || topicId === 'oop-abstract-concrete-classes' || topicId === 'oop-pure-virtual-functions') {
    return [
      makeOopStep(0, 'Base Pointer Holds Derived Object', 'Shape* s = new Circle() binds static type Shape* to heap Circle instance containing hidden vptr.', 10, { staticType: 'Shape*', dynamicType: 'Circle', binding: 'Late (Runtime)' }, [
        { id: 'ptr', label: 'Shape* s (Stack)', kind: 'smart-ptr', x: -3.2, y: 0, highlight: 'active', address: '0x2000', members: [{ name: 'points to', visibility: 'public', value: '0x4000' }] },
        { id: 'obj', label: 'Circle Instance (Heap)', kind: 'object', x: 0, y: 0, highlight: 'found', address: '0x4000', members: [{ name: '__vptr', visibility: 'private', isVirtual: true, value: '-> Circle::vtable' }, { name: 'radius', visibility: 'private', value: '5' }] },
        { id: 'vt', label: 'Circle::vtable', kind: 'vtable', x: 3.3, y: 0, highlight: 'default', members: [{ name: 'area()', visibility: 'public', isVirtual: true, value: 'Circle::area' }, { name: '~Shape()', visibility: 'public', isVirtual: true, value: '~Circle' }] },
      ], [
        { id: 'a1', from: 'ptr', to: 'obj', kind: 'owns', label: 's->area()', highlight: 'active' },
        { id: 'a2', from: 'obj', to: 'vt', kind: 'vptr', label: 'vptr lookup', highlight: 'compare' },
      ], 'Base Pointer Resolves Runtime Type via __vptr'),
      makeOopStep(1, 'vtable Dispatches Circle::area()', 'Runtime follows __vptr -> Circle::vtable and executes Circle::area() & virtual ~Circle() cleanly.', 12, { dispatched: 'Circle::area()', result: 78.5 }, [
        { id: 'ptr', label: 'Shape* s (Stack)', kind: 'smart-ptr', x: -3.2, y: 0, highlight: 'sorted', address: '0x2000', members: [{ name: 'call', visibility: 'public', value: 's->area()' }] },
        { id: 'obj', label: 'Circle Instance (Heap)', kind: 'object', x: 0, y: 0, highlight: 'found', address: '0x4000', members: [{ name: '__vptr', visibility: 'private', isVirtual: true, value: 'active' }, { name: 'area()', visibility: 'public', isVirtual: true, value: '78.5' }] },
        { id: 'vt', label: 'Circle::vtable', kind: 'vtable', x: 3.3, y: 0, highlight: 'found', members: [{ name: '[0] area()', visibility: 'public', isVirtual: true, value: 'SELECTED' }] },
      ], [
        { id: 'a1', from: 'ptr', to: 'obj', kind: 'calls', label: 'deref', highlight: 'found' },
        { id: 'a2', from: 'obj', to: 'vt', kind: 'vptr', label: 'dispatched!', highlight: 'found' },
      ], 'Late Binding Complete: Invoked Circle::area() = 78.5'),
    ];
  }

  if (topicId === 'oop-new-delete' || topicId === 'oop-dynamic-constructors' || topicId === 'oop-memory-leak' || topicId === 'oop-allocation-failures' || topicId === 'oop-self-referential-class') {
    return [
      makeOopStep(0, 'Heap Allocation via new', 'new allocates memory on the Heap free store and returns its base address 0x4000.', 6, { allocated: '0x4000', leaked: 'false' }, [
        { id: 'stk', label: 'Stack Frame', kind: 'smart-ptr', x: -2.4, y: 0, highlight: 'active', address: '0x1000', members: [{ name: 'int* ptr', visibility: 'public', value: '0x4000' }] },
        { id: 'hp', label: 'Heap Block', kind: 'object', x: 2.2, y: 0, highlight: 'new', address: '0x4000', members: [{ name: 'value', visibility: 'public', value: '42' }, { name: 'state', visibility: 'public', value: 'LIVE' }] },
      ], [{ id: 'al', from: 'stk', to: 'hp', kind: 'owns', label: 'new int(42)', highlight: 'new' }], 'Allocated on Heap at 0x4000'),
      makeOopStep(1, 'Deallocation via delete & Reset nullptr', 'delete ptr frees 0x4000 back to the OS/allocator, then ptr = nullptr prevents dangling access.', 9, { freed: '0x4000', 'ptr': 'nullptr', leak: 0 }, [
        { id: 'stk', label: 'Stack Frame', kind: 'smart-ptr', x: -2.4, y: 0, highlight: 'sorted', address: '0x1000', members: [{ name: 'int* ptr', visibility: 'public', value: 'nullptr' }] },
        { id: 'hp', label: 'Heap Block (Freed)', kind: 'object', x: 2.2, y: 0, highlight: 'deleted', address: '0x4000', members: [{ name: 'state', visibility: 'private', value: 'RELEASED' }] },
      ], [{ id: 'dl', from: 'stk', to: 'hp', kind: 'calls', label: 'delete ptr', highlight: 'deleted' }], 'Heap Freed Cleanly — Zero Memory Leak'),
    ];
  }

  // Module 9: Exceptions, Templates & STL Overview
  if (topicId.includes('exception') || topicId.includes('throwing') || topicId.includes('catching') || topicId.includes('rethrowing')) {
    return [
      makeOopStep(0, 'try Block Throws Exception', 'divide(10, 0) executes throw runtime_error(...) and aborts normal sequential return.', 7, { threw: 'DivideByZero', stackDepth: 2 }, [
        { id: 'main', label: 'main() try/catch', kind: 'class', x: -2.8, y: 0, highlight: 'default', members: [{ name: 'catch(const char*)', visibility: 'public', value: 'waiting' }] },
        { id: 'fn', label: 'divide(10, 0)', kind: 'object', x: 2.2, y: 0, highlight: 'warning', members: [{ name: 'throw', visibility: 'public', value: '"Div by zero"' }] },
      ], [{ id: 'th', from: 'fn', to: 'main', kind: 'calls', label: 'unwind & throw!', highlight: 'warning' }], 'Exception Thrown: Stack Unwinding Active'),
      makeOopStep(1, 'Matching catch Handler Executes', 'First matching catch block handles the exception gracefully (or rethrows with throw;).', 12, { caught: 'true', recovered: 'true' }, [
        { id: 'main', label: 'catch(const char* msg)', kind: 'class', x: -2.8, y: 0, highlight: 'found', members: [{ name: 'msg', visibility: 'public', value: '"Div by zero"' }, { name: 'status', visibility: 'public', value: 'recovered' }] },
        { id: 'fn', label: 'divide frame', kind: 'object', x: 2.2, y: 0, highlight: 'eliminated', members: [{ name: 'local RAII', visibility: 'public', value: 'destroyed' }] },
      ], [{ id: 'ct', from: 'fn', to: 'main', kind: 'calls', label: 'caught!', highlight: 'found' }], 'Handled Safely in Matching catch Block'),
    ];
  }

  // Templates & STL Containers / Algorithms / Iterators fallback
  return [
    makeOopStep(0, 'Generic Template & STL Triad', 'Compile-time template instantiation generates type-safe specialization Box<int> & Box<string>.', 6, { instantiated: 'T=int, T=string', overhead: '0 runtime' }, [
      { id: 'tpl', label: 'template<typename T>', kind: 'template', x: 0, y: 1.5, highlight: 'pivot', members: [{ name: 'Container / Box<T>', visibility: 'public' }, { name: 'Algorithm(begin, end)', visibility: 'public' }] },
      { id: 'ti', label: 'Instantiated <int>', kind: 'object', x: -2.4, y: -0.9, highlight: 'active', members: [{ name: 'val', visibility: 'public', value: '42' }] },
      { id: 'ts', label: 'Instantiated <string>', kind: 'object', x: 2.4, y: -0.9, highlight: 'found', members: [{ name: 'val', visibility: 'public', value: '"C++"' }] },
    ], [
      { id: 'g1', from: 'tpl', to: 'ti', kind: 'owns', label: 'compile-time', highlight: 'active' },
      { id: 'g2', from: 'tpl', to: 'ts', kind: 'owns', label: 'compile-time', highlight: 'found' },
    ], 'Templates Instantiate Zero-Overhead Type-Safe Code'),
  ];
}
