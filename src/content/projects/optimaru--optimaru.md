---
repo: "optimaru/optimaru"
name: "optimaru"
description: "Open-source C++ metaheuristic solver with Python bindings for routing, scheduling, and assignment."
readmeQualityOk: true
url: "https://github.com/optimaru/optimaru"
homepage: "https://optimaru.com"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [58, 42]
topics: ["combinatorial-optimization", "cpp", "header-only", "local-search", "metaheuristics", "operations-research", "scheduling", "solver", "vehicle-routing"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-28T17:28:05Z"
lastCommitAt: "2026-11-28T11:12:54Z"
lastReleaseAt: "2026-11-23T22:46:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 57
maintainers: ["iswy1310", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d9f5898790290c3ef36611a1553ce0ea98ebbbeef6a545c84ee97a95832774e/optimaru/optimaru"
---

# optimaru

A metaheuristic optimization engine for real-world routing, scheduling,
timetabling and allocation, with 24 ready-to-use models you call from Python.

This repository contains the free, open-source edition. The Enterprise edition
hosts the same engine as the optimaru API. To switch an existing Python program
to the API, add a single setting for the API key
([Solving on the optimaru API](#solving-on-the-optimaru-api)).

Documentation: <https://optimaru.github.io/optimaru/> (built from [`docs/`](https://github.com/optimaru/optimaru/blob/HEAD/docs)
with MkDocs; the API reference is generated from the sources).

## Quick start

```bash
pip install optimaru
```

Each use case has a subpackage, such as `optimaru.vehicle_routing` and
`optimaru.school_timetabling`. Prebuilt wheels are available for Linux, macOS and
Windows (Python 3.11+, pydantic 2.11+). No C++ toolchain is needed. Every use case has
two entry points: `solve(problem, ...)` for a problem built in Python, and
`solve_request(request)` for a pydantic request (JSON in, JSON out).
