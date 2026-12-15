---
repo: "tuist/struo"
name: "struo"
description: "Run once. Reuse everywhere."
readmeQualityOk: true
url: "https://github.com/tuist/struo"
homepage: "https://struo.run"
language: "Rust"
languages: ["Rust"]
languagePcts: [58]
topics: ["bazel", "build-system", "compiler"]
stars: 77
forks: 9
openIssues: 15
closedIssues: 62
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-04-28T17:45:39Z"
lastCommitAt: "2026-12-15T23:35:21Z"
lastReleaseAt: "2026-05-11T16:15:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 39
maintainers: ["ampagent", "renovate[bot]", "shgew"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e7dc6ca02a70bc2644dede4d86c3b5a4dcbd5afcf60294835641af16364ff65/tuist/struo"
---

Shared caching, affected test selection, and optional remote execution for developers, coding agents, and CI.

---

*Struo* is Latin for "I build". Bring caching and remote execution to your
builds, wherever you start:

| Start from | What Struo does |
| --- | --- |
| **Your scripts** | Declares cacheable work with `# struo` headers. Remote execution needs an eligible command and a compatible provider environment. |
| **Your projects** | Derives targets from supported native definitions, including Cargo, Swift Package Manager, Xcode, and Mix. Each adapter has documented limits; some are experimental. |
| **Your build graph** | Declares typed targets in Struo's own language and composes them into one queryable graph. |

Start with one script or a supported native project before modeling more work.
Check the [ecosystem guides](https://struo.run/docs/guide/graph/ecosystems) for
toolchain requirements, dependency-resolution behavior, and unsupported features.
For adoption tradeoffs, [compare Struo with Bazel and Buck2](https://struo.run/docs/guide/getting-started#compare-struo-with-bazel-and-buck2).

## Quick start

Install Struo with [mise](https://mise.jdx.dev/):
