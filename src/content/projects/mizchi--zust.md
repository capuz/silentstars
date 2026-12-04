---
repo: "mizchi/zust"
name: "zust"
description: "experimental alternative rustc"
readmeQualityOk: true
url: "https://github.com/mizchi/zust"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 13
forks: 1
openIssues: 94
closedIssues: 109
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-18T05:33:37Z"
lastCommitAt: "2026-12-04T20:26:40Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 91
undervaluedScore: 42
maintainers: ["github-actions[bot]", "mizchi"]
openGraphImageUrl: "https://opengraph.githubassets.com/04a1e7cfc8ab1a2f34310a88627119029bfbfa480f8b3c4487aba6b7c8211600/mizchi/zust"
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
