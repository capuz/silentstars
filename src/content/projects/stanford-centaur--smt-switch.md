---
repo: "stanford-centaur/smt-switch"
name: "smt-switch"
description: "A generic C++ API for SMT solving. It provides abstract classes which can be implemented by different SMT solvers."
readmeQualityOk: true
url: "https://github.com/stanford-centaur/smt-switch"
language: "C++"
languages: ["C++"]
languagePcts: [84]
stars: 145
forks: 57
openIssues: 17
closedIssues: 48
watchers: 5
contributors: 33
recentReleases: 0
createdAt: "2019-04-10T20:54:11Z"
lastCommitAt: "2026-12-07T10:12:33Z"
lastReleaseAt: "2025-11-13T13:39:11Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 94
undervaluedScore: 44
maintainers: ["CyanoKobalamyne", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/31bb4f19c86bcdbb1bab8b192e324545300568d74a8cd5692222a9c4c6f38713/stanford-centaur/smt-switch"
---

# Smt-Switch

A generic C++ API for SMT solving. It provides abstract classes which can be
implemented by different SMT solvers.

## Quick Start

```sh
./configure.sh --<solver1> --<solver2>
cd build
cmake --build .
ctest
```

The available solvers and their specific dependencies are described in the
Solvers section below.

For an example of how to link and use `smt-switch`, please see the
[examples directory](https://github.com/stanford-centaur/smt-switch/blob/HEAD/examples).

## Architecture Overview

There are three abstract classes:

- `AbsSmtSolver`
- `AbsSort`
- `AbsTerm`

Each of them has a `using` statement that names a smart pointer of that type,
e.g. `using Term = shared_ptr<AbsTerm>;`. The key thing to remember when using
this library is that all solver-specific objects are pointers to the abstract
base class. `SmtSolver`, `Sort`, and `Term` are all smart pointers. Note: there
are many convenience functions which operate on these pointers, so they may not
*look* like pointers. Additionally, the library also includes `using` statements
for commonly used data structures, for example, `TermVec` is a vector of shared
pointers to `AbsTerm`s.
