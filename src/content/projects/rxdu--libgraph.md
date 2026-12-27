---
repo: "rxdu/libgraph"
name: "libgraph"
description: "C++ class templates for graph construction and search"
readmeQualityOk: true
url: "https://github.com/rxdu/libgraph"
homepage: "https://docs.rdu.im/libgraph/"
language: "C++"
languages: ["C++"]
languagePcts: [93]
topics: ["graph", "astar", "dijkstra"]
stars: 15
forks: 3
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 2
createdAt: "2016-11-10T21:18:48Z"
lastCommitAt: "2026-12-27T07:45:50Z"
lastReleaseAt: "2026-12-25T02:06:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 76
maintainers: ["rxdu"]
openGraphImageUrl: "https://opengraph.githubassets.com/641069829a93af4bb94a531cd15c3d20cec0ddb25e4e167aa244fdf25d9369f4/rxdu/libgraph"
---

# libgraph: a C++ Graph Library

A modern, header-only C++11 library for graph construction and pathfinding algorithms. Designed for high performance with thread-safe concurrent searches and generic cost types.

## Key Features

- **High Performance**: O(m+n) space complexity, optimized priority queues, 35% faster search contexts
- **Thread-Safe**: Concurrent searches using external SearchContext, no race conditions
- **Generic**: Custom cost types, comparators, and state indexing - works with any data structure
- **Complete Algorithm Suite**: A*, Dijkstra, BFS, DFS with unified framework
- **Robust**: Comprehensive exception handling, structure validation, memory safety via RAII
- **Well-Documented**: Extensive API reference, tutorials, and working examples

### Generic State Types
```cpp
struct GameState {
    int x, y, health, ammo;
    int64_t GetId() const { return y*1000 + x; }  // Auto-detected by DefaultIndexer
};
Graph<GameState> game_world;
```

### Custom Cost Types
```cpp
struct TravelCost {
    double time, distance, comfort;
    bool operator<(const TravelCost& other) const { /* lexicographic comparison */ }
};
Graph<Location, TravelCost> multi_criteria_graph;
```
