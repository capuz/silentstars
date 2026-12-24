---
repo: "phayes/nibe"
name: "nibe"
description: "WESL GPU Computational Toolkit"
readmeQualityOk: true
url: "https://github.com/phayes/nibe"
language: "WESL"
languages: ["WESL", "Jinja"]
languagePcts: [64, 31]
stars: 5
forks: 0
openIssues: 6
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-28T15:32:40Z"
lastCommitAt: "2026-12-24T12:35:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 38
maintainers: ["phayes"]
openGraphImageUrl: "https://opengraph.githubassets.com/427e2a8b161afba6e8597e1bce8e2164972266301cd35bf530fe9bac2c92174c/phayes/nibe"
---

**A general-purpose GPU compute shader library built with [WESL](https://wesl-lang.dev/).**

Nibe is a toolkit providing reusable algorithms, data structures, and computational primitives for general-purpose GPU computing.

Nibe aims to make GPU programming more modular, composable, and portable through a comprehensive collection of shader modules that can be imported directly into WESL kernels.

**Status**: Early development. Expect frequent breaking changes.

## Getting Started

- [The Nibe Book](https://phayes.github.io/nibe/) - Comprehensive documentation, concepts, and examples.
- [Getting Started](https://phayes.github.io/nibe/getting-started.html) - Add Nibe to your project and write your first shader.
- [Library Reference](https://phayes.github.io/nibe/lib/) - Detailed function signatures, documentation, and API contracts.
- [Workgroup Integration](https://phayes.github.io/nibe/workgroup.html) - Configure workgroup dimensions, invocation contexts, and subgroup functionality.
- [Known Issues](https://phayes.github.io/nibe/known_issues.html) - Floating-point rules and platform defects that can affect results.

## Design Philosophy

Nibe is built around several principles:
