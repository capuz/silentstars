---
repo: "sdiehl/prism"
name: "prism"
description: "A functional language with algebraic effects, multishot continuations, and native codegen"
readmeQualityOk: true
url: "https://github.com/sdiehl/prism"
homepage: "https://sdiehl.github.io/prism/"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 179
forks: 10
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 3
recentReleases: 0
createdAt: "2026-06-20T08:17:48Z"
lastCommitAt: "2026-12-18T05:38:27Z"
lastReleaseAt: "2026-07-12T07:15:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 16
maintainers: ["sdiehl", "benjohnbarnes", "joelburget"]
openGraphImageUrl: "https://opengraph.githubassets.com/1bb26445ffdbbcdd0069b813beffa62f33de62e4008c2653a053488922602923/sdiehl/prism"
---

Prism is an impure functional language whose type system tracks side effects. Effect rows are inferred and compose through ordinary calls, with no monads. An effect handled inside a function disappears from its type, so internally effectful code can be reused as pure code.

The compiler is built for determinism. Definitions and packages are content-addressed, runs can be recorded and replayed, and suspended continuations carry the identity of the code they resume against. Native code is generated through LLVM and checked byte for byte against a reference interpreter modeled in Lean.

Try it in the browser at the [Prism playground](https://sdiehl.github.io/prism/play/).

Read the [language specification](https://sdiehl.github.io/prism/spec.html) and the [compiler documentation](https://sdiehl.github.io/prism/compiler.html).

The [`examples/`](https://github.com/sdiehl/prism/blob/HEAD/examples) directory contains a tour of most advanced features, and my [blog post](https://www.stephendiehl.com/posts/prism/) explains the project design.
