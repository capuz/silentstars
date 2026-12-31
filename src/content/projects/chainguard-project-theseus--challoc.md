---
repo: "chainguard-project-theseus/challoc"
name: "challoc"
description: "A C-ABI malloc replacement in Rust"
readmeQualityOk: true
url: "https://github.com/chainguard-project-theseus/challoc"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
stars: 6
forks: 3
openIssues: 60
closedIssues: 187
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2026-09-27T16:39:59Z"
lastCommitAt: "2026-12-30T11:08:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 57
maintainers: ["mattmoor", "EyeCantCU", "stevebeattie"]
openGraphImageUrl: "https://opengraph.githubassets.com/8accf4423c7725c9b2a13373977b7669d239a03cd03c64ac6d197a249ad7e43d/chainguard-project-theseus/challoc"
---

# challoc

A memory-safe, jemalloc-compatible `malloc` for Wolfi and Chainguard OS.

challoc is a general-purpose allocator written in `no_std` Rust that
exports the C allocation functions, the glibc extras and jemalloc's
extended API (`mallocx`, `sdallocx`, `mallctl`, `malloc_stats_print`,
`MALLOCX_*`), so a program built for jemalloc runs on it unchanged. It is
meant to be the allocator Wolfi packages such as Valkey and Ruby link
instead of jemalloc. Three things set it apart:
