---
repo: "externpro/externpro"
name: "externpro"
description: "A CMake build platform and dependency provider with reusable CI (continuous integration) pipelines."
readmeQualityOk: true
url: "https://github.com/externpro/externpro"
language: "CMake"
languages: ["CMake", "Python"]
languagePcts: [62, 20]
topics: ["attestation", "build-pipelines", "cmake", "continuous-integration", "cross-platform", "dependency-graphs", "dev-container", "docker", "docker-compose", "extensible"]
stars: 6
forks: 6
openIssues: 68
closedIssues: 318
watchers: 4
contributors: 2
recentReleases: 9
createdAt: "2024-01-18T22:02:49Z"
lastCommitAt: "2026-12-29T20:42:03Z"
lastReleaseAt: "2026-12-29T20:19:51Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "under_pressure", "fork_magnet"]
healthScore: 96
undervaluedScore: 93
maintainers: ["github-actions[bot]", "smanders"]
openGraphImageUrl: "https://opengraph.githubassets.com/019f1b07c83bfae90c737009691a62ff48c40bf757d69edeaa20077229dcc4cd/externpro/externpro"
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
