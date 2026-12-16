---
repo: "slowy07/metis"
name: "metis"
description: "C/C++ project management with feature rich configuration"
readmeQualityOk: true
url: "https://github.com/slowy07/metis"
homepage: "https://metiscpp.vercel.app/"
language: "C++"
languages: ["C++"]
languagePcts: [94]
topics: ["c", "cpp", "project-management", "tool", "tools"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 18
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-05-09T03:46:46Z"
lastCommitAt: "2026-12-16T02:08:15Z"
lastReleaseAt: "2026-12-15T16:20:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 49
maintainers: ["slowy07", "yusqohid"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1233521607/5bd57944-6439-45cc-a146-1a1ad4fcf6ce"
fundingLinks: ["GITHUB:https://github.com/slowy07"]
---

](https://github.com/slowy07/metis/actions)

Fast, C++20-powered pre-commit hook and CI generator. Ensures code quality before every push with zero runtime dependencies: a single static binary that replaces Python- and Node-based pre-commit frameworks.

## Features

- **Parallel check execution** : run linters concurrently via Bash background jobs
- **Pattern-aware filtering** : apply checks only to matching file extensions (`.cpp`, `.hpp`, etc.)
- **Zero runtime dependencies** : single static binary; no Python/Node required
- **Auto-generate CI workflows** : GitHub Actions and GitLab CI workflows mirroring local hooks
- **.clang-format scaffolding** : generate `.clang-format` with configurable style presets
- **.clang-tidy** integration : static analysis with curated check preset (`minimal`, `standard`, `strict`)
- **CMake scaffolding** : generate `CMakeLists.txt` with compiler warnings, sanitizers, clang-tidy/clang-format integration, and testing
- **Conan support** : generate `conanfile.py` alongside CMakeLists.txt for Conan package manager integration
- **Hook syntax validation** : generated bash hooks are validated with `bash -n` before install
- **Git worktree support** :…
