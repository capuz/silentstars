---
repo: "amlalabs/fictionet-sdk"
name: "fictionet-sdk"
description: "Fictionet SDK: a simulated internet for AI agent evals and RL"
readmeQualityOk: true
url: "https://github.com/amlalabs/fictionet-sdk"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-30T15:28:25Z"
lastCommitAt: "2026-12-27T15:34:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 47
maintainers: ["souvik1997"]
openGraphImageUrl: "https://opengraph.githubassets.com/3c63267610682119e2fc386bc4cdec89771e9a9cbb8a423a617038f8d4f2aedb/amlalabs/fictionet-sdk"
---

# Fictionet

Fictionet is a TCP/IP stack in Rust that runs inside your program. You hand it
packets, the time and memory; it gives you TCP and UDP sockets. It is `no_std`,
does no I/O of its own, and a whole network, open connections included, can be
copied with `clone`.

A computer-checked proof shows that the stack follows its RFCs.

## Use it

```toml
[dependencies]
fictionet = { git = "https://github.com/amlalabs/fictionet-sdk" }
```

It needs Rust 1.99 or later. This program is a TCP server and its client on
one network, joined by a loopback device:
