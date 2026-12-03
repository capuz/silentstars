---
repo: "githubnext/projections"
name: "projections"
description: "Review code changes (without reviewing code)"
readmeQualityOk: true
url: "https://github.com/githubnext/projections"
homepage: "https://gh.io/projections"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [48, 32]
topics: ["architecture", "code-review", "code-visualization", "developer-tools", "diagrams", "github-actions", "vscode-extension"]
stars: 73
forks: 6
openIssues: 3
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-11-14T00:28:16Z"
lastCommitAt: "2026-12-03T01:30:11Z"
lastReleaseAt: "2026-12-02T00:51:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 39
maintainers: ["agorischek"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1457238537/9d1f8d5c-043f-49dc-ab66-ff43b2063380"
discussionCount: 0
---

# <img src="https://raw.githubusercontent.com/githubnext/projections/HEAD/brand/projections-mark-two-tone.svg" width="28" height="28" alt=""> Projections

> **Review code changes (without reviewing code)**

At this point, there's simply too much code to actually read it line-by-line...
but that doesn't mean we shouldn't understand the systems we create and are
responsible for. Projections is a prototype for creating repeatable,
customizable representations of your codebase, for both points in time (e.g.
commits) and changes (e.g. pull requests). You can use projections to illustrate
module dependencies, service architectures, database schemas, security policies,
tool output, and really anything you can imagine. Projections are deterministic
by default, but can contain generative aspects when useful.

To get started, you can give your agent this prompt:

```txt
Set up Projections by following https://github.com/githubnext/projections/blob/main/SETUP.md, configure/implement a few projections specifically for my codebase, and show them to me in the viewer.
```
