---
repo: "lineofflight/bookland"
name: "bookland"
description: "Ruby wrapper to ISBNs"
readmeQualityOk: true
url: "https://github.com/lineofflight/bookland"
language: "TypeScript"
languages: ["TypeScript", "Go", "Rust"]
languagePcts: [22, 22, 21]
stars: 17
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2012-03-19T16:13:03Z"
lastCommitAt: "2026-12-16T14:46:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 78
undervaluedScore: 31
maintainers: ["hakanensari"]
openGraphImageUrl: "https://opengraph.githubassets.com/be42b25698bb9359439818db939ed573547475d850648159cf723e1931f2cd99/lineofflight/bookland"
---

# Bookland

Immutable, offline ISBN-10 and ISBN-13 library across seven languages: Go, Ruby, Python, JavaScript/TypeScript, Rust, Elixir, and PHP.

Every implementation ships an embedded snapshot of the International ISBN Agency's range table ([`ranges.json`](https://github.com/lineofflight/bookland/blob/HEAD/ranges.json)), runs entirely offline with no runtime dependencies or mutable global state, and passes the shared conformance suite in [`spec/tests.json`](https://github.com/lineofflight/bookland/blob/HEAD/spec/tests.json). An explicit JSON loader lets callers supply a fresher `ranges.json` snapshot without mutating the embedded default.

For live book metadata, edition records, and library catalogue lookups, see [isbn.io](https://isbn.io).
