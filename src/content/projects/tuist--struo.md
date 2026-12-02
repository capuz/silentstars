---
repo: "tuist/struo"
name: "struo"
description: "Run once. Reuse everywhere."
readmeQualityOk: true
url: "https://github.com/tuist/struo"
homepage: "https://struo.run"
language: "Rust"
languages: ["Rust", "Starlark"]
languagePcts: [64, 20]
topics: ["bazel", "build-system", "compiler"]
stars: 66
forks: 8
openIssues: 3
closedIssues: 61
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-04-28T17:45:39Z"
lastCommitAt: "2026-12-01T23:50:04Z"
lastReleaseAt: "2026-05-11T16:15:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 41
maintainers: ["ampagent", "renovate[bot]", "shgew"]
openGraphImageUrl: "https://opengraph.githubassets.com/001cc327ceada5a346d2b7f3141edea38ab7b82ab8f381b5eefe32079b18e0af/tuist/struo"
---

Caching and remote execution for developers and coding agents alike.

---

*Struo* is Latin for "I build". Bring caching and remote execution to your
builds, wherever you start:

| Start from | What Struo does |
| --- | --- |
| **Your scripts** | Makes existing automation cacheable and remotely executable with a few `# struo` header lines. |
| **Your projects** | Builds Cargo, Swift Package Manager, Xcode, Bazel, and other existing projects without migrating to a new build definition. |
| **Your build graph** | Declares typed targets in Struo's own language and composes them into one queryable graph. |

Developer experience comes first. Reliable, reproducible builds should fit your
project, not require you to adopt the assumptions of an enterprise-scale build
system.

## Quick start

Install Struo with [mise](https://mise.jdx.dev/):

```sh
mise use -g "github:tuist/struo@$(mise latest github:tuist/struo)"
```

Point it at a project you already have:

```sh
cd path/to/project
struo query targets
struo build
struo test
```

Or make a script cacheable by declaring what it reads and writes:
