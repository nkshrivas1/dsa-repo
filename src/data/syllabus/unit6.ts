import { TopicDefinition } from '../../types/syllabus';

export const UNIT6_TOPICS: TopicDefinition[] = [
  {
    id: 'graph-intro-representations',
    unitId: 'unit-6',
    unitNumber: 6,
    title: 'Graph Concepts & Interactive 3D Graph Builder',
    shortTitle: 'Graph Intro & Builder',
    subtopics: ['Vertices & Edges', 'Directed vs Undirected', 'Weighted vs Unweighted', 'Adjacency List & Matrix'],
    learningObjectives: [
      'Build custom 3D graphs by adding/removing vertices and weighted/directed edges.',
      'Understand Adjacency Matrix vs Adjacency List trade-offs.',
    ],
    visualizerKind: 'graph',
    visualizerPreset: 'builder',
    estimatedMinutes: 12,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'A Graph G = (V, E) is a non-linear structure of Vertices (nodes) connected by Edges, which can be Directed or Undirected and Weighted or Unweighted.',
      whyNeedIt:
        'Graphs model real-world networks: Google Maps roads, social networks, internet routers, and task dependencies.',
      realWorldAnalogy:
        'Cities on a map (Vertices) connected by one-way or two-way highways (Directed/Undirected Edges) with distances in km (Weights).',
      howItWorks: [
        'Adjacency Matrix: V × V grid where M[u][v] stores weight (fast edge lookup O(1), uses O(V²) space).',
        'Adjacency List: each vertex holds a list of neighbor pairs (v, weight) — space O(V + E).',
      ],
      algorithmSteps: [
        'Add vertices V and edges (u, v, w).',
        'Toggle Directed vs Undirected (adds reverse edge automatically).',
        'Inspect live graph structure in 3D before running traversals or shortest paths.',
      ],
      cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int V = 4;
    vector<vector<pair<int,int>>> adj(V); // (neighbor, weight)
    adj[0].push_back({1, 4});
    adj[0].push_back({2, 1});
    adj[2].push_back({1, 2});
    cout << "Vertex 0 has " << adj[0].size() << " outgoing edges\\n";
    return 0;
}`,
      cppInputOutput: {
        input: 'Edges (0->1, w=4), (0->2, w=1), (2->1, w=2)',
        output: 'Vertex 0 has 2 outgoing edges',
      },
      timeComplexity: {
        best: 'O(1) matrix edge check',
        average: 'O(V + E) list traversal',
        worst: 'O(V²) matrix scan',
        explanation: 'Adjacency lists shine on sparse graphs; matrices give O(1) edge existence checks.',
      },
      spaceComplexity: {
        auxiliary: 'O(V + E) list / O(V²) matrix',
        explanation: 'Sparse graphs save massive RAM with Adjacency Lists.',
      },
      commonMistakes: [
        'Forgetting to add both (u->v) and (v->u) when representing an undirected graph.',
      ],
      importantObservations: [
        'Use the interactive Graph Builder controls to add nodes, connect weighted edges, and toggle Directed/Undirected!',
      ],
      practiceQuestions: [
        {
          id: 'p-6-1',
          question: 'Which representation is better for a social network with 10 million users and 50 edges per user?',
          hint: 'Compare 10^14 matrix cells vs 5 * 10^8 list entries.',
          solution: 'Adjacency List O(V + E), because an Adjacency Matrix of 10^14 cells would not fit in memory.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-6-1',
          question: 'What is the space complexity of an Adjacency Matrix for a graph with V vertices and E edges?',
          options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)'],
          correctIndex: 3,
          explanation: 'An adjacency matrix always allocates a V × V 2D table regardless of edge count.',
        },
      ],
    },
  },
  {
    id: 'graph-bfs',
    unitId: 'unit-6',
    unitNumber: 6,
    title: 'Breadth-First Search (BFS)',
    shortTitle: 'BFS Traversal',
    subtopics: ['Level-by-Level Exploration', 'FIFO Queue', 'Visited Set', 'Unweighted Shortest Path'],
    learningObjectives: [
      'Explore a graph layer-by-layer from a source vertex using a Queue.',
      'Watch the live Queue contents and visited vertices update in 3D.',
    ],
    visualizerKind: 'graph',
    visualizerPreset: 'bfs',
    estimatedMinutes: 14,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Breadth-First Search (BFS) explores a graph outward in concentric rings — visiting all immediate neighbors (distance 1) before distance-2 neighbors, using a FIFO Queue.',
      whyNeedIt:
        'BFS guarantees the shortest path (fewest hops) in unweighted graphs and powers peer-to-peer discovery and web crawlers.',
      realWorldAnalogy:
        'Dropping a pebble in a calm pond: ripples expand outward in evenly spaced circular waves.',
      howItWorks: [
        'Mark start vertex visited and push into Queue.',
        'While Queue is not empty: pop front vertex u.',
        'For every unvisited neighbor v of u: mark v visited and push v into Queue.',
      ],
      algorithmSteps: [
        'visited[start] = true; queue.push(start).',
        'While !queue.empty():',
        '  u = queue.front(); queue.pop().',
        '  For neighbor v of u: if !visited[v], mark visited and push v.',
      ],
      cppCode: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

void bfs(int start, const vector<vector<int>>& adj) {
    vector<bool> vis(adj.size(), false);
    queue<int> q;
    vis[start] = true; q.push(start);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << char('A' + u) << " ";
        for (int v : adj[u]) {
            if (!vis[v]) { vis[v] = true; q.push(v); }
        }
    }
    cout << endl;
}

int main() {
    vector<vector<int>> adj = {{1,2}, {3}, {1,4}, {5}, {3,5}, {}};
    cout << "BFS: ";
    bfs(0, adj);
    return 0;
}`,
      cppInputOutput: {
        input: 'Start at A in sample graph',
        output: 'Level-order visit: A B C D E F',
      },
      timeComplexity: {
        best: 'O(V + E)',
        average: 'O(V + E)',
        worst: 'O(V + E)',
        explanation: 'Every vertex is enqueued once and every edge is inspected at most twice (undirected).',
      },
      spaceComplexity: {
        auxiliary: 'O(V)',
        explanation: 'Visited array and FIFO queue hold at most V vertices.',
      },
      commonMistakes: [
        'Marking visited when POPPING instead of when PUSHING — causing duplicate vertices in the queue!',
      ],
      importantObservations: [
        'Mark visited immediately when pushing into the queue to avoid duplicates.',
      ],
      practiceQuestions: [
        {
          id: 'p-6-2',
          question: 'Why does BFS find the shortest path in unweighted graphs?',
          hint: 'Think about the order in which distances 1, 2, 3... enter the queue.',
          solution: 'All vertices at distance d are explored before any vertex at distance d+1.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-6-2',
          question: 'Which data structure drives Breadth-First Search (BFS)?',
          options: ['Stack', 'Queue', 'Min Heap', 'Hash Table'],
          correctIndex: 1,
          explanation: 'BFS uses a FIFO Queue to explore neighbors level by level.',
        },
      ],
    },
  },
  {
    id: 'graph-dfs',
    unitId: 'unit-6',
    unitNumber: 6,
    title: 'Depth-First Search (DFS)',
    shortTitle: 'DFS Traversal',
    subtopics: ['Deep Exploration & Backtracking', 'Stack / Recursion', 'Cycle Detection & Topological Order'],
    learningObjectives: [
      'Plunge as deep as possible along each branch before backtracking using a Stack.',
      'Compare DFS stack behavior directly against BFS queue behavior.',
    ],
    visualizerKind: 'graph',
    visualizerPreset: 'dfs',
    estimatedMinutes: 14,
    difficulty: 'Intermediate',
    content: {
      whatIsIt:
        'Depth-First Search (DFS) plunges down one path as far as possible until hitting a dead end or visited vertex, then backtracks using a Stack (or recursion).',
      whyNeedIt:
        'DFS powers maze solving, cycle detection, topological sorting, and finding connected components.',
      realWorldAnalogy:
        'Exploring a hedge maze by walking straight down corridors and only turning back at dead ends.',
      howItWorks: [
        'Push start onto Stack (or call dfs(start)).',
        'Pop u; if unvisited, mark visited and push unvisited neighbors.',
        'Backtrack automatically when all neighbors of a vertex are visited.',
      ],
      algorithmSteps: [
        'Mark u visited and process u.',
        'For each neighbor v of u:',
        '  If !visited[v], recursively call dfs(v).',
      ],
      cppCode: `#include <iostream>
#include <vector>
using namespace std;

void dfs(int u, const vector<vector<int>>& adj, vector<bool>& vis) {
    vis[u] = true;
    cout << char('A' + u) << " ";
    for (int v : adj[u]) {
        if (!vis[v]) dfs(v, adj, vis);
    }
}

int main() {
    vector<vector<int>> adj = {{1,2}, {3}, {1,4}, {5}, {3,5}, {}};
    vector<bool> vis(6, false);
    cout << "DFS: ";
    dfs(0, adj, vis);
    cout << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Start at A in sample graph',
        output: 'Depth-first order: A B D E C F',
      },
      timeComplexity: {
        best: 'O(V + E)',
        average: 'O(V + E)',
        worst: 'O(V + E)',
        explanation: 'Every vertex and edge is explored once.',
      },
      spaceComplexity: {
        auxiliary: 'O(V)',
        explanation: 'Recursion call stack or explicit stack holds up to V vertices.',
      },
      commonMistakes: [
        'Forgetting the visited array on cyclic graphs, causing infinite recursion!',
      ],
      importantObservations: [
        'Notice the Stack HUD in the 3D Graph scene showing active backtracking state.',
      ],
      practiceQuestions: [
        {
          id: 'p-6-3',
          question: 'Does DFS guarantee the shortest path between two vertices?',
          hint: 'What if the first deep branch takes a long detour?',
          solution: 'No! DFS finds A path, not necessarily the shortest one.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-6-3',
          question: 'What is the time complexity of DFS using an Adjacency List?',
          options: ['O(V)', 'O(V + E)', 'O(V * E)', 'O(V²)'],
          correctIndex: 1,
          explanation: 'Each vertex is visited once and its adjacency list is scanned once: O(V + E).',
        },
      ],
    },
  },
  {
    id: 'dijkstra-algorithm',
    unitId: 'unit-6',
    unitNumber: 6,
    title: "Dijkstra's Shortest Path Algorithm",
    shortTitle: "Dijkstra's Algorithm",
    subtopics: ['Single-Source Shortest Path', 'Greedy Relaxation', 'Non-Negative Weights', 'Tentative Distance Table'],
    learningObjectives: [
      'Watch tentative distances relax step by step from source to all vertices.',
      'Highlight the final shortest-path tree in 3D.',
    ],
    visualizerKind: 'graph',
    visualizerPreset: 'dijkstra',
    estimatedMinutes: 16,
    difficulty: 'Advanced',
    content: {
      whatIsIt:
        'Dijkstra’s Algorithm finds the shortest path from a single source vertex to all other vertices in a graph with NON-NEGATIVE edge weights.',
      whyNeedIt:
        'GPS navigation, network routing (OSPF), and flight cost optimization rely on Dijkstra’s greedy shortest-path discovery.',
      realWorldAnalogy:
        'Flooding water through pipes of varying lengths: water reaches the closest intersection first, locking in its fastest arrival time before spreading outward.',
      howItWorks: [
        'Initialize dist[source] = 0 and all other dist[v] = ∞.',
        'Repeatedly pick the unvisited vertex u with the smallest tentative dist[u].',
        'Mark u finalized and relax outgoing edges (u, v, w): if dist[u] + w < dist[v], update dist[v].',
      ],
      algorithmSteps: [
        'Set dist[src] = 0, others = INF.',
        'Push (0, src) into Min-Priority Queue.',
        'Pop u with smallest dist; if stale, skip.',
        'For each edge (u -> v, w): if dist[u] + w < dist[v], update dist[v] and push.',
      ],
      cppCode: `#include <iostream>
#include <vector>
#include <queue>
#include <utility>
using namespace std;

vector<int> dijkstra(int V, int src, vector<vector<pair<int,int>>>& adj) {
    vector<int> dist(V, 1e9);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;
    dist[src] = 0; pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}

int main() {
    vector<vector<pair<int,int>>> adj(4);
    adj[0].push_back({1, 4}); adj[0].push_back({2, 2});
    adj[2].push_back({1, 1}); adj[1].push_back({3, 3});
    auto d = dijkstra(4, 0, adj);
    for (int i = 0; i < 4; i++) cout << char('A' + i) << "=" << d[i] << " ";
    cout << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Source A with positive weighted edges',
        output: 'Shortest distances finalized for all reachable vertices',
      },
      timeComplexity: {
        best: 'O((V + E) log V)',
        average: 'O((V + E) log V)',
        worst: 'O((V + E) log V)',
        explanation: 'With a binary min-heap priority queue, each edge relaxation takes O(log V).',
      },
      spaceComplexity: {
        auxiliary: 'O(V + E)',
        explanation: 'Stores distances, parent pointers, and priority queue entries.',
      },
      commonMistakes: [
        'Running Dijkstra on graphs with NEGATIVE edge weights — greedy locking assumes distances never decrease later!',
      ],
      importantObservations: [
        'Watch each vertex distance badge update from ∞ to its finalized shortest distance!',
      ],
      practiceQuestions: [
        {
          id: 'p-6-4',
          question: 'Why does Dijkstra fail with negative edge weights?',
          hint: 'Suppose u is finalized at dist=5, then a longer path of 8 hits a -5 edge.',
          solution: 'Dijkstra locks a vertex once popped; a negative edge later could produce a shorter path to an already-finalized vertex.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-6-4',
          question: "Which condition MUST hold for Dijkstra's algorithm to guarantee correct shortest paths?",
          options: [
            'Graph must be a tree',
            'All edge weights must be non-negative (>= 0)',
            'Graph must be unweighted',
            'Vertices must be sorted',
          ],
          correctIndex: 1,
          explanation: 'Non-negative weights ensure greedy distance finalization is permanent.',
        },
      ],
    },
  },
  {
    id: 'bellman-ford-algorithm',
    unitId: 'unit-6',
    unitNumber: 6,
    title: 'Bellman-Ford Algorithm',
    shortTitle: 'Bellman-Ford Algorithm',
    subtopics: ['V - 1 Edge Relaxation Rounds', 'Negative Edge Weights', 'Negative Cycle Detection'],
    learningObjectives: [
      'Relax every edge V - 1 times to handle negative edge weights safely.',
      'Detect negative-weight cycles on the V-th verification pass.',
    ],
    visualizerKind: 'graph',
    visualizerPreset: 'bellman-ford',
    estimatedMinutes: 16,
    difficulty: 'Advanced',
    content: {
      whatIsIt:
        'Bellman-Ford computes single-source shortest paths even when edges have NEGATIVE weights, by relaxing every edge V - 1 times.',
      whyNeedIt:
        'Handles negative costs (e.g., financial arbitrage, energy regeneration, distance vector routing RIP) where Dijkstra fails, and detects negative cycles.',
      realWorldAnalogy:
        'Re-checking every flight deal across V-1 layovers so even discount rebates (negative edges) propagate fairly across the whole map.',
      howItWorks: [
        'Initialize dist[src] = 0, others = ∞.',
        'Repeat V - 1 times: for EVERY edge (u, v, w), if dist[u] + w < dist[v], update dist[v].',
        'Run 1 extra pass: if ANY edge can still relax, a Negative Weight Cycle exists!',
      ],
      algorithmSteps: [
        'Initialize dist[src] = 0.',
        'Loop pass = 1 to V - 1:',
        '  For every edge (u, v, w): relax if dist[u] + w < dist[v].',
        'Run V-th pass to detect negative cycles.',
      ],
      cppCode: `#include <iostream>
#include <vector>
#include <tuple>
using namespace std;

bool bellmanFord(int V, int src, vector<tuple<int,int,int>>& edges, vector<int>& dist) {
    dist.assign(V, 1e9); dist[src] = 0;
    for (int i = 1; i <= V - 1; i++) {
        for (auto [u, v, w] : edges) {
            if (dist[u] < 1e9 && dist[u] + w < dist[v])
                dist[v] = dist[u] + w;
        }
    }
    for (auto [u, v, w] : edges)
        if (dist[u] < 1e9 && dist[u] + w < dist[v]) return false; // Negative cycle!
    return true;
}

int main() {
    vector<tuple<int,int,int>> edges = {{0,1,6},{0,2,7},{1,3,5},{2,3,-3}};
    vector<int> dist;
    if (bellmanFord(4, 0, edges, dist)) {
        for (int i = 0; i < 4; i++) cout << char('A' + i) << "=" << dist[i] << " ";
        cout << endl;
    }
    return 0;
}`,
      cppInputOutput: {
        input: 'Directed graph with a negative edge weight (e.g., -3)',
        output: 'Valid shortest distances without failing on negative weight',
      },
      timeComplexity: {
        best: 'O(V * E)',
        average: 'O(V * E)',
        worst: 'O(V * E)',
        explanation: 'V - 1 rounds each scanning all E edges.',
      },
      spaceComplexity: {
        auxiliary: 'O(V)',
        explanation: 'Distance and parent arrays of size V.',
      },
      commonMistakes: [
        'Relaxing from INF: checking dist[u] + w < dist[v] when dist[u] == INF and w < 0 creates false "INF - 3 < INF" relaxations! Always guard dist[u] != INF.',
      ],
      importantObservations: [
        'Try toggling negative edges in the 3D Graph scene and watch Bellman-Ford relax them accurately!',
      ],
      practiceQuestions: [
        {
          id: 'p-6-5',
          question: 'Why does Bellman-Ford run at most V - 1 iterations?',
          hint: 'How many edges can a simple path across V vertices contain?',
          solution: 'Any simple shortest path has at most V - 1 edges; each pass settles at least one more edge along every shortest path.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-6-5',
          question: 'How does Bellman-Ford detect a negative-weight cycle?',
          options: [
            'If dist[src] becomes positive',
            'If any edge can still be relaxed during the V-th pass',
            'If a vertex has degree 0',
            'If the graph is undirected',
          ],
          correctIndex: 1,
          explanation: 'After V-1 passes, all simple shortest paths are settled; further improvement proves a negative cycle.',
        },
      ],
    },
  },
  {
    id: 'floyd-warshall-algorithm',
    unitId: 'unit-6',
    unitNumber: 6,
    title: 'Floyd-Warshall Algorithm',
    shortTitle: 'Floyd-Warshall Algorithm',
    subtopics: ['All-Pairs Shortest Paths', 'Dynamic Programming Matrix', 'Intermediate Vertex k'],
    learningObjectives: [
      'Compute shortest paths between ALL pairs (i, j) simultaneously.',
      'Watch the live V × V distance matrix update for each intermediate vertex k.',
    ],
    visualizerKind: 'graph',
    visualizerPreset: 'floyd-warshall',
    estimatedMinutes: 16,
    difficulty: 'Advanced',
    content: {
      whatIsIt:
        'Floyd-Warshall is a Dynamic Programming algorithm that finds shortest paths between EVERY pair of vertices (i, j) in a single V × V matrix.',
      whyNeedIt:
        'When you need all-pairs distances (dense graphs, transit hubs, transitive closure) without running Dijkstra V separate times.',
      realWorldAnalogy:
        'Building a complete city-to-city mileage chart where you check whether routing through Hub City k makes every pair (i -> j) shorter.',
      howItWorks: [
        'Initialize dist[i][j] = weight(i, j), dist[i][i] = 0, others = ∞.',
        'For each intermediate vertex k = 0..V-1:',
        '  For every pair (i, j): dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).',
      ],
      algorithmSteps: [
        'Initialize V × V matrix D with direct edge weights.',
        'Loop k from 0 to V - 1 (outermost loop!).',
        '  Loop i from 0 to V - 1:',
        '    Loop j from 0 to V - 1:',
        '      If D[i][k] + D[k][j] < D[i][j], update D[i][j].',
      ],
      cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void floydWarshall(int V, vector<vector<int>>& dist) {
    for (int k = 0; k < V; k++) {          // k MUST be outermost!
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][k] < 1e9 && dist[k][j] < 1e9)
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
            }
        }
    }
}

int main() {
    const int INF = 1e9;
    vector<vector<int>> dist = {
        {0, 4, 2, INF},
        {INF, 0, INF, 5},
        {INF, 1, 0, 8},
        {INF, INF, INF, 0}
    };
    floydWarshall(4, dist);
    cout << "Shortest A->D = " << dist[0][3] << endl;
    return 0;
}`,
      cppInputOutput: {
        input: 'Weighted directed graph matrix',
        output: 'Complete V×V shortest-path matrix for all pairs',
      },
      timeComplexity: {
        best: 'O(V³)',
        average: 'O(V³)',
        worst: 'O(V³)',
        explanation: 'Three nested loops over V vertices.',
      },
      spaceComplexity: {
        auxiliary: 'O(V²)',
        explanation: 'Stores the V × V all-pairs distance matrix.',
      },
      commonMistakes: [
        'Putting loop k inside i and j instead of as the outermost loop — that breaks the DP state!',
      ],
      importantObservations: [
        'If any diagonal entry dist[i][i] becomes negative (< 0), the graph contains a negative cycle.',
      ],
      practiceQuestions: [
        {
          id: 'p-6-6',
          question: 'Why must the k loop be the outermost loop in Floyd-Warshall?',
          hint: 'What does D^(k)[i][j] depend on?',
          solution: 'Stage k requires all paths using intermediates {0..k-1} to be completely computed first.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-6-6',
          question: 'What problem does the Floyd-Warshall algorithm solve?',
          options: [
            'Minimum Spanning Tree',
            'All-Pairs Shortest Paths',
            'Topological Sort',
            'Bipartite Matching',
          ],
          correctIndex: 1,
          explanation: 'Floyd-Warshall computes shortest distances between every pair of vertices (i, j) in O(V³).',
        },
      ],
    },
  },
];
