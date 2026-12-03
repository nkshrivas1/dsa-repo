import {
  ElementHighlight,
  GraphEdgeViz,
  GraphVertexViz,
  GraphVizState,
  VisualizationStep,
} from '../../types/visualization';

export interface CustomGraphInput {
  vertices: { id: string; label: string; x: number; y: number; z: number }[];
  edges: { id: string; from: string; to: string; weight: number }[];
  directed: boolean;
  weighted: boolean;
}

export const DEFAULT_GRAPH: CustomGraphInput = {
  directed: true,
  weighted: true,
  vertices: [
    { id: 'A', label: 'A', x: -3.2, y: 1.3, z: 0 },
    { id: 'B', label: 'B', x: -0.6, y: 2.2, z: 0.6 },
    { id: 'C', label: 'C', x: -0.6, y: -0.4, z: -0.6 },
    { id: 'D', label: 'D', x: 2.0, y: 1.9, z: -0.4 },
    { id: 'E', label: 'E', x: 2.2, y: -0.6, z: 0.5 },
    { id: 'F', label: 'F', x: 4.0, y: 0.7, z: 0 },
  ],
  edges: [
    { id: 'e1', from: 'A', to: 'B', weight: 4 },
    { id: 'e2', from: 'A', to: 'C', weight: 2 },
    { id: 'e3', from: 'B', to: 'D', weight: 5 },
    { id: 'e4', from: 'C', to: 'B', weight: 1 },
    { id: 'e5', from: 'C', to: 'E', weight: 6 },
    { id: 'e6', from: 'D', to: 'F', weight: 2 },
    { id: 'e7', from: 'E', to: 'D', weight: 1 },
    { id: 'e8', from: 'E', to: 'F', weight: 3 },
  ],
};

export const NEGATIVE_WEIGHT_GRAPH: CustomGraphInput = {
  directed: true,
  weighted: true,
  vertices: [
    { id: 'A', label: 'A', x: -3.2, y: 0.6, z: 0 },
    { id: 'B', label: 'B', x: -0.4, y: 2.0, z: 0.4 },
    { id: 'C', label: 'C', x: -0.4, y: -1.0, z: -0.4 },
    { id: 'D', label: 'D', x: 2.6, y: 1.2, z: 0 },
    { id: 'E', label: 'E', x: 3.4, y: -0.8, z: 0.3 },
  ],
  edges: [
    { id: 'ne1', from: 'A', to: 'B', weight: 6 },
    { id: 'ne2', from: 'A', to: 'C', weight: 7 },
    { id: 'ne3', from: 'B', to: 'D', weight: 5 },
    { id: 'ne4', from: 'B', to: 'C', weight: 8 },
    { id: 'ne5', from: 'C', to: 'D', weight: -3 },
    { id: 'ne6', from: 'C', to: 'E', weight: 9 },
    { id: 'ne7', from: 'D', to: 'B', weight: -2 },
    { id: 'ne8', from: 'D', to: 'E', weight: 4 },
  ],
};

function makeGraphState(
  graph: CustomGraphInput,
  algorithm: GraphVizState['algorithm'],
  vHl: Record<string, ElementHighlight> = {},
  eHl: Record<string, ElementHighlight> = {},
  distances: Record<string, number | string> = {},
  visited: string[] = [],
  frontier: string[] = [],
  banner = '',
  matrix?: (number | string)[][],
  activeMatrixCell?: [number, number]
): GraphVizState {
  const vertices: GraphVertexViz[] = graph.vertices.map((v) => ({
    ...v,
    highlight: vHl[v.id] ?? (visited.includes(v.id) ? 'sorted' : 'default'),
    distance: distances[v.id],
  }));
  const edges: GraphEdgeViz[] = graph.edges.map((e) => ({
    ...e,
    directed: graph.directed,
    highlight: eHl[e.id] ?? 'default',
  }));
  return {
    kind: 'graph',
    algorithm,
    vertices,
    edges,
    directed: graph.directed,
    weighted: graph.weighted,
    frontier,
    visited,
    matrix,
    matrixLabels: graph.vertices.map((v) => v.label),
    activeMatrixCell,
    banner,
  };
}

function getNeighbors(graph: CustomGraphInput, u: string) {
  const res: { v: string; weight: number; edgeId: string }[] = [];
  graph.edges.forEach((e) => {
    if (e.from === u) res.push({ v: e.to, weight: e.weight, edgeId: e.id });
    else if (!graph.directed && e.to === u) res.push({ v: e.from, weight: e.weight, edgeId: e.id });
  });
  return res;
}

export function generateGraphBuilderSteps(graph: CustomGraphInput): VisualizationStep<GraphVizState>[] {
  return [
    {
      stepIndex: 0,
      title: 'Interactive 3D Graph Explorer',
      explanation: `Graph has ${graph.vertices.length} vertices and ${graph.edges.length} ${graph.directed ? 'directed' : 'undirected'} edges. Add nodes/edges or switch to BFS, DFS, Dijkstra, Bellman-Ford, or Floyd-Warshall!`,
      codeLine: 6,
      variables: { vertices: graph.vertices.length, edges: graph.edges.length, directed: String(graph.directed) },
      state: makeGraphState(graph, 'builder', {}, {}, {}, [], [], `${graph.vertices.length} Vertices, ${graph.edges.length} Edges`),
    },
  ];
}

export function generateBFSSteps(graph: CustomGraphInput, startId: string): VisualizationStep<GraphVizState>[] {
  const start = graph.vertices.some((v) => v.id === startId) ? startId : graph.vertices[0]?.id;
  if (!start) return [];
  const visited = new Set<string>([start]);
  const visitedOrder: string[] = [];
  const queue: string[] = [start];
  const activeEdges: Record<string, ElementHighlight> = {};

  const steps: VisualizationStep<GraphVizState>[] = [
    {
      stepIndex: 0,
      title: `BFS Start at ${start}`,
      explanation: `Mark ${start} visited and push into FIFO Queue.`,
      codeLine: 4,
      variables: { start, queue: queue.join(', ') },
      state: makeGraphState(graph, 'bfs', { [start]: 'active' }, {}, {}, [], [...queue], `Queue: [${queue.join(', ')}]`),
    },
  ];

  while (queue.length > 0) {
    const u = queue.shift()!;
    visitedOrder.push(u);
    const newlyPushed: string[] = [];
    getNeighbors(graph, u).forEach(({ v, edgeId }) => {
      if (!visited.has(v)) {
        visited.add(v);
        queue.push(v);
        newlyPushed.push(v);
        activeEdges[edgeId] = 'found';
      }
    });
    steps.push({
      stepIndex: steps.length,
      title: `Dequeue ${u}`,
      explanation: newlyPushed.length
        ? `Popped ${u}; discovered & enqueued neighbors [${newlyPushed.join(', ')}].`
        : `Popped ${u}; all neighbors already visited.`,
      codeLine: 7,
      variables: { current: u, queue: queue.join(', ') || 'EMPTY', visited: visitedOrder.join(' -> ') },
      state: makeGraphState(
        graph,
        'bfs',
        { [u]: 'active', ...Object.fromEntries(newlyPushed.map((id) => [id, 'new'])) },
        { ...activeEdges },
        {},
        [...visitedOrder],
        [...queue],
        `BFS Order: ${visitedOrder.join(' → ')} | Queue: [${queue.join(', ')}]`
      ),
    });
  }
  return steps;
}

export function generateDFSSteps(graph: CustomGraphInput, startId: string): VisualizationStep<GraphVizState>[] {
  const start = graph.vertices.some((v) => v.id === startId) ? startId : graph.vertices[0]?.id;
  if (!start) return [];
  const visited = new Set<string>();
  const visitedOrder: string[] = [];
  const stack: string[] = [start];
  const treeEdges: Record<string, ElementHighlight> = {};

  const steps: VisualizationStep<GraphVizState>[] = [
    {
      stepIndex: 0,
      title: `DFS Start at ${start}`,
      explanation: `Push source ${start} onto the DFS Stack.`,
      codeLine: 2,
      variables: { start, stack: start },
      state: makeGraphState(graph, 'dfs', { [start]: 'active' }, {}, {}, [], [start], `Stack: [${start}]`),
    },
  ];

  function dfs(u: string) {
    visited.add(u);
    visitedOrder.push(u);
    steps.push({
      stepIndex: steps.length,
      title: `Visit ${u} (Depth ${stack.length})`,
      explanation: `Marked ${u} visited. Exploring unvisited neighbors deeply before backtracking.`,
      codeLine: 3,
      variables: { current: u, stack: stack.join(' -> '), visited: visitedOrder.join(' -> ') },
      state: makeGraphState(
        graph,
        'dfs',
        { [u]: 'active' },
        { ...treeEdges },
        {},
        [...visitedOrder],
        [...stack],
        `DFS: ${visitedOrder.join(' → ')} | Stack: [${stack.join(', ')}]`
      ),
    });
    for (const { v, edgeId } of getNeighbors(graph, u)) {
      if (!visited.has(v)) {
        treeEdges[edgeId] = 'found';
        stack.push(v);
        dfs(v);
        stack.pop();
      }
    }
  }
  dfs(start);
  return steps;
}

export function generateDijkstraSteps(graph: CustomGraphInput, startId: string): VisualizationStep<GraphVizState>[] {
  const start = graph.vertices.some((v) => v.id === startId) ? startId : graph.vertices[0]?.id;
  if (!start) return [];
  const dist: Record<string, number> = {};
  const parentEdge: Record<string, string> = {};
  const settled = new Set<string>();
  graph.vertices.forEach((v) => (dist[v.id] = v.id === start ? 0 : Infinity));

  const fmtDist = () =>
    Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, v === Infinity ? '∞' : v]));

  const steps: VisualizationStep<GraphVizState>[] = [
    {
      stepIndex: 0,
      title: `Initialize Dijkstra at ${start}`,
      explanation: `Set dist[${start}] = 0 and all other tentative distances = ∞.`,
      codeLine: 4,
      variables: { source: start },
      state: makeGraphState(graph, 'dijkstra', { [start]: 'active' }, {}, fmtDist(), [], [start], `dist[${start}] = 0`),
    },
  ];

  while (settled.size < graph.vertices.length) {
    let bestU: string | null = null;
    let bestD = Infinity;
    graph.vertices.forEach((v) => {
      if (!settled.has(v.id) && dist[v.id] < bestD) {
        bestD = dist[v.id];
        bestU = v.id;
      }
    });
    if (!bestU) break;
    settled.add(bestU);

    const edgeHl: Record<string, ElementHighlight> = {};
    Object.values(parentEdge).forEach((eid) => (edgeHl[eid] = 'found'));

    const relaxedNames: string[] = [];
    getNeighbors(graph, bestU).forEach(({ v, weight, edgeId }) => {
      const w = graph.weighted ? Math.max(0, weight) : 1;
      if (!settled.has(v) && dist[bestU!] + w < dist[v]) {
        dist[v] = dist[bestU!] + w;
        parentEdge[v] = edgeId;
        edgeHl[edgeId] = 'swap';
        relaxedNames.push(`${v}=${dist[v]}`);
      }
    });

    steps.push({
      stepIndex: steps.length,
      title: `Settle ${bestU} (dist = ${dist[bestU]})`,
      explanation: relaxedNames.length
        ? `Locked shortest distance for ${bestU} (${dist[bestU]}). Relaxed neighbors: ${relaxedNames.join(', ')}.`
        : `Locked shortest distance for ${bestU} (${dist[bestU]}). No shorter neighbor paths found.`,
      codeLine: relaxedNames.length ? 9 : 7,
      variables: { settled: bestU, dist: dist[bestU], relaxed: relaxedNames.join(', ') || 'none' },
      state: makeGraphState(
        graph,
        'dijkstra',
        { [bestU]: 'active' },
        edgeHl,
        fmtDist(),
        Array.from(settled),
        [],
        `Settled ${bestU}=${dist[bestU]} ${relaxedNames.length ? '| Updated: ' + relaxedNames.join(', ') : ''}`
      ),
    });
  }

  const finalEdges: Record<string, ElementHighlight> = {};
  Object.values(parentEdge).forEach((eid) => (finalEdges[eid] = 'found'));
  steps.push({
    stepIndex: steps.length,
    title: 'Dijkstra Shortest-Path Tree Complete',
    explanation: `All reachable shortest distances from ${start} are finalized!`,
    codeLine: 14,
    variables: fmtDist(),
    state: makeGraphState(
      graph,
      'dijkstra',
      {},
      finalEdges,
      fmtDist(),
      Array.from(settled),
      [],
      `Final Shortest Paths from ${start}`
    ),
  });
  return steps;
}

export function generateBellmanFordSteps(graph: CustomGraphInput, startId: string): VisualizationStep<GraphVizState>[] {
  const start = graph.vertices.some((v) => v.id === startId) ? startId : graph.vertices[0]?.id;
  if (!start) return [];
  const dist: Record<string, number> = {};
  const parentEdge: Record<string, string> = {};
  graph.vertices.forEach((v) => (dist[v.id] = v.id === start ? 0 : Infinity));
  const fmt = () => Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, v === Infinity ? '∞' : v]));

  const directedEdges = graph.directed
    ? graph.edges
    : graph.edges.flatMap((e) => [e, { ...e, id: e.id, from: e.to, to: e.from }]);

  const steps: VisualizationStep<GraphVizState>[] = [
    {
      stepIndex: 0,
      title: `Bellman-Ford Init (V = ${graph.vertices.length})`,
      explanation: `Run V - 1 = ${graph.vertices.length - 1} edge-relaxation rounds. Works even with negative edge weights!`,
      codeLine: 2,
      variables: { source: start, rounds: graph.vertices.length - 1 },
      state: makeGraphState(graph, 'bellman-ford', { [start]: 'active' }, {}, fmt(), [start], [], `Source = ${start}`),
    },
  ];

  for (let pass = 1; pass <= graph.vertices.length - 1; pass++) {
    let anyChanged = false;
    const roundUpdates: string[] = [];
    const eHl: Record<string, ElementHighlight> = {};
    directedEdges.forEach((e) => {
      if (dist[e.from] !== Infinity && dist[e.from] + e.weight < dist[e.to]) {
        dist[e.to] = dist[e.from] + e.weight;
        parentEdge[e.to] = e.id;
        eHl[e.id] = 'swap';
        anyChanged = true;
        roundUpdates.push(`${e.from}->${e.to} (${dist[e.to]})`);
      }
    });
    steps.push({
      stepIndex: steps.length,
      title: `Relaxation Round ${pass} of ${graph.vertices.length - 1}`,
      explanation: anyChanged
        ? `Relaxed edges: ${roundUpdates.join(', ')}.`
        : `No distances improved in Round ${pass} — already converged early!`,
      codeLine: 6,
      variables: { round: pass, updates: roundUpdates.join(', ') || 'none' },
      state: makeGraphState(
        graph,
        'bellman-ford',
        {},
        eHl,
        fmt(),
        Object.keys(dist).filter((k) => dist[k] < Infinity),
        [],
        `Round ${pass}: ${roundUpdates.length ? roundUpdates.join(', ') : 'Converged'}`
      ),
    });
    if (!anyChanged) break;
  }

  let hasNegCycle = false;
  directedEdges.forEach((e) => {
    if (dist[e.from] !== Infinity && dist[e.from] + e.weight < dist[e.to]) hasNegCycle = true;
  });

  const finalEdges: Record<string, ElementHighlight> = {};
  Object.values(parentEdge).forEach((eid) => (finalEdges[eid] = 'found'));

  steps.push({
    stepIndex: steps.length,
    title: hasNegCycle ? 'Negative Weight Cycle Detected!' : 'No Negative Cycles — Complete',
    explanation: hasNegCycle
      ? 'The V-th pass found a relaxable edge — a negative-weight cycle exists!'
      : 'Verified on V-th pass: no negative cycles. Shortest paths finalized!',
    codeLine: 10,
    variables: { negativeCycle: String(hasNegCycle) },
    state: makeGraphState(
      graph,
      'bellman-ford',
      {},
      finalEdges,
      fmt(),
      Object.keys(dist).filter((k) => dist[k] < Infinity),
      [],
      hasNegCycle ? 'WARNING: Negative Cycle!' : 'Shortest Paths Verified'
    ),
  });
  return steps;
}

export function generateFloydWarshallSteps(graph: CustomGraphInput): VisualizationStep<GraphVizState>[] {
  const V = graph.vertices.length;
  const idxMap = Object.fromEntries(graph.vertices.map((v, i) => [v.id, i]));
  const D: number[][] = Array.from({ length: V }, (_, i) =>
    Array.from({ length: V }, (_, j) => (i === j ? 0 : Infinity))
  );
  graph.edges.forEach((e) => {
    const u = idxMap[e.from];
    const v = idxMap[e.to];
    if (u !== undefined && v !== undefined) {
      D[u][v] = Math.min(D[u][v], e.weight);
      if (!graph.directed) D[v][u] = Math.min(D[v][u], e.weight);
    }
  });

  const fmtMatrix = () => D.map((row) => row.map((val) => (val === Infinity ? '∞' : val)));

  const steps: VisualizationStep<GraphVizState>[] = [
    {
      stepIndex: 0,
      title: 'Initialize V×V Distance Matrix',
      explanation: `Direct edge weights loaded into ${V}×${V} matrix D. Diagonal D[i][i] = 0.`,
      codeLine: 1,
      variables: { V },
      state: makeGraphState(graph, 'floyd-warshall', {}, {}, {}, [], [], 'Initial Direct Matrix', fmtMatrix()),
    },
  ];

  for (let k = 0; k < V; k++) {
    const kLabel = graph.vertices[k].label;
    let updatedCell: [number, number] | undefined;
    const improvements: string[] = [];
    for (let i = 0; i < V; i++) {
      for (let j = 0; j < V; j++) {
        if (D[i][k] !== Infinity && D[k][j] !== Infinity && D[i][k] + D[k][j] < D[i][j]) {
          D[i][j] = D[i][k] + D[k][j];
          updatedCell = [i, j];
          improvements.push(`${graph.vertices[i].label}→${graph.vertices[j].label}=${D[i][j]}`);
        }
      }
    }
    steps.push({
      stepIndex: steps.length,
      title: `Intermediate Hub k = ${kLabel}`,
      explanation: improvements.length
        ? `Routing via ${kLabel} shortened: ${improvements.slice(0, 4).join(', ')}${improvements.length > 4 ? '...' : ''}.`
        : `Routing via ${kLabel} produced no shorter paths.`,
      codeLine: 5,
      variables: { k: kLabel, improvementsCount: improvements.length },
      state: makeGraphState(
        graph,
        'floyd-warshall',
        { [graph.vertices[k].id]: 'pivot' },
        {},
        {},
        [graph.vertices[k].id],
        [],
        `Via ${kLabel}: ${improvements.length} update(s)`,
        fmtMatrix(),
        updatedCell
      ),
    });
  }
  return steps;
}
