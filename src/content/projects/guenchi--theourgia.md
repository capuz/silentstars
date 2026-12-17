---
repo: "guenchi/Theourgia"
name: "Theourgia"
description: "A block-graph store for LLM agents"
readmeQualityOk: true
url: "https://github.com/guenchi/Theourgia"
homepage: "https://theourgia.dev"
language: "Scheme"
languages: ["Scheme"]
languagePcts: [99]
topics: ["block-graph", "llm-tool", "store"]
stars: 26
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-09-10T13:56:30Z"
lastCommitAt: "2026-12-17T06:29:57Z"
lastReleaseAt: "2026-11-01T18:59:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 46
maintainers: ["guenchi"]
openGraphImageUrl: "https://opengraph.githubassets.com/89a932421227dd46b5559380de960128806bdcc4344616cd6d7d928e20f9b5ee/guenchi/Theourgia"
---

# Theourgia

A block-graph store where agents and people write together.
Licensed under the Apache License, Version 2.0. See LICENSE.

## Installing

**Requirements: Chez Scheme, libuv, and igropyr.** Chez Scheme 10.1.0, 10.3.0, 10.4.0 or 10.4.1 (the datum
printer is measured identical on these; on any other version the verbs that print a datum refuse with
`(error unsupported-printer-version)`). On Homebrew the Chez binary is `chez`, not `scheme`; use that
name wherever `scheme` appears below, and set `THEOURGIA_SCHEME=chez`: the programs start each other (the daemon, `core.sc`, `eval`'s worker) with `THEOURGIA_SCHEME`, else `scheme`.
