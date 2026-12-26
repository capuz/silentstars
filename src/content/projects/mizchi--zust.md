---
repo: "mizchi/zust"
name: "zust"
description: "experimental alternative rustc"
readmeQualityOk: true
url: "https://github.com/mizchi/zust"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 21
forks: 1
openIssues: 39
closedIssues: 381
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-18T05:33:37Z"
lastCommitAt: "2026-12-26T20:40:22Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 43
maintainers: ["mizchi", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/039685eda61d873e142182cda331f71a2a5189b448292a694c8f8684d418689a/mizchi/zust"
---

# zust

**zustc** is a compiler for a subset of Rust built for fast incremental builds. **zust-analyzer** is a lightweight LSP server.

- **zustc** has its own front end: lexer, parser and type inference. It generates code with Cranelift (the default) or
  minclif, its own small x86-64 backend. It is tuned for the edit-one-thing-and-rebuild loop of development, and tries
  to minimize:
  - rebuild time
  - peak memory
  - disk used by the cache
  - output binary size

  zustc can compile itself.
- **zust-analyzer** is an LSP server for editors. It answers definition, references, hover, completion, rename and more
  with a light analysis over the token stream and a table of definitions. It works on ordinary Rust workspaces, and
  also indexes std and dependency crates.
