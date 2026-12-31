---
repo: "amlalabs/fictionet-sdk"
name: "fictionet-sdk"
description: "A TCP/IP stack in Rust that runs inside your program, with a computer-checked proof that it follows its RFCs. no_std, no I/O of its own, cloneable."
readmeQualityOk: true
url: "https://github.com/amlalabs/fictionet-sdk"
language: "Lean"
languages: ["Lean"]
languagePcts: [91]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-30T15:28:25Z"
lastCommitAt: "2026-12-30T10:16:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 47
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/2204be1c6e6e4bce11481f6d188c8aeeb1d0199a8d0e0f3813d439957f64f653/amlalabs/fictionet-sdk"
---

# Fictionet

Fictionet is a TCP/IP stack in Rust that runs inside your program. You hand it
packets, the time and memory; it gives you TCP and UDP sockets. It is `no_std`,
does no I/O of its own, and has a C API.

A computer-checked proof shows that the stack follows its RFCs.

On one TCP connection, a message of 1,460 bytes costs 5,933 processor instructions,
both ends counted; it costs 7,137 with smoltcp and 6,123 with lwIP. When a 100 Mbit/s
link with a round trip of 50 ms loses 1% of the packets, one transfer of 16 MiB runs
at 2.67 Mbit/s, against 1.69 with smoltcp and 2.45 with lwIP. The price is size:
Fictionet takes about four to seven times their flash.
[Size and speed](https://github.com/amlalabs/fictionet-sdk/blob/HEAD/crates/net/README.md#size-and-speed) has all the figures, and where
the others are ahead.

## Use it

```toml
[dependencies]
fictionet = { git = "https://github.com/amlalabs/fictionet-sdk" }
```

It needs Rust 1.100 or later. This program is a TCP server and its client on
one network, joined by a loopback device:
