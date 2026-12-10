---
repo: "externpro/externpro"
name: "externpro"
description: "A CMake build platform and dependency provider with reusable CI (continuous integration) pipelines."
readmeQualityOk: true
url: "https://github.com/externpro/externpro"
language: "CMake"
languages: ["CMake", "Shell"]
languagePcts: [68, 21]
topics: ["attestation", "build-pipelines", "cmake", "continuous-integration", "cross-platform", "dependency-graphs", "dev-container", "docker", "docker-compose", "extensible"]
stars: 6
forks: 6
openIssues: 83
closedIssues: 284
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2024-01-18T22:02:49Z"
lastCommitAt: "2026-12-09T22:45:23Z"
lastReleaseAt: "2025-07-19T05:13:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure", "fork_magnet"]
healthScore: 94
undervaluedScore: 84
maintainers: ["smanders", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e664010680e2bb3057a69ad6c63ac2a102aad0384753bd89e32d84fbd0e71968/externpro/externpro"
postedAt: "2026-12-03T03:06:46.744Z"
---

# externpro

**BYOS: build your own stack**

A CMake build platform and dependency provider with reusable CI (continuous integration) pipelines.

**Contents**
- [Why externpro?](#why-externpro)
- [Who is externpro for?](#who-is-externpro-for)
- [What externpro provides](#what-externpro-provides)
- [Documentation](#documentation)
- [Getting Started](#getting-started)
- [History](#history)

## Why externpro?

externpro exists to make builds reproducible and reusable across projects: same toolchain, same dependencies, same CI - across developers, machines, and projects - so teams can move faster with fewer "works on my machine" surprises.

What pain does it remove?
- Toolchain drift and "works on my machine" failures across developers and CI.
- Dependency sprawl: each repo reinventing how third-party libraries are fetched, built, patched, and packaged.
- CI duplication: repeated build/test/release logic that slowly diverges across projects.
- Onboarding time: long time-to-first-successful-build for new contributors.
- Supply-chain blind spots: difficulty answering "what did we build?" and "what is in this artifact?".
