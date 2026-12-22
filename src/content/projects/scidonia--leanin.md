---
repo: "scidonia/leanin"
name: "leanin"
description: "A Tokio-inspired concurrency library and work-stealing scheduler for Lean 4, with machine-checked proofs."
readmeQualityOk: true
url: "https://github.com/scidonia/leanin"
language: "Shell"
languages: ["Shell", "Lean"]
languagePcts: [50, 45]
stars: 42
forks: 4
openIssues: 12
closedIssues: 237
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-08T09:39:19Z"
lastCommitAt: "2026-12-22T12:48:04Z"
lastReleaseAt: "2026-12-14T18:54:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 44
maintainers: ["matko"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e4557e193a897b56052b3f8477f0453849827459b3629994f6b5a932877e7b8/scidonia/leanin"
---

# `LeanIn`

LeanIn is a concurrency runtime with a work-stealing scheduler for **Lean 4**. The basic thrust is that we can use techniques found in tokio and node to get a runtime for concurrency that is on par with other highly concurrent languages but which lives in a proof assistant. The basic trick is to use **data, not closures** — i.e. defunctionalisation rather than vanilla `do`.

The default `LeanIn` library is the concurrency toolkit: `import LeanIn` brings in the runtime, scheduler, task and async interfaces, data structures and their model. It carries no HTTP layer: **0.11.0 removes LeanIn's HTTP/1.1 codec, server, handler layer and compatibility shims, and the optional `LeanIn.Http` Lake target they were built as**; downstream protocols own that surface.

A first-time reader should start with [`docs/introduction.md`](https://github.com/scidonia/leanin/blob/HEAD/docs/introduction.md): the first-principles introduction and design series builds the shared vocabulary and a mental model first, and the rest of this README assumes them.
