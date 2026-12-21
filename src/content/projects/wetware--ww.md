---
repo: "wetware/ww"
name: "ww"
description: "Decentralized operating system for AI agents and their tools. Run WebAssembly Cells with explicit capabilities."
readmeQualityOk: true
url: "https://github.com/wetware/ww"
homepage: "https://wetware.run"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["capability-based-security", "capnproto", "decentralized", "ipfs", "libp2p", "p2p", "rust", "wasm", "webassembly", "wasi"]
stars: 24
forks: 3
openIssues: 186
closedIssues: 290
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2024-03-26T14:42:45Z"
lastCommitAt: "2026-12-21T14:29:52Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 60
maintainers: ["lthibault", "mikelsr"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c23ea5b2d99967d8d0125f11b6259267e8b8035b3bc9271d1626a801942e78e/wetware/ww"
---

# Wetware

**Build AI swarms across machines you don't own.**

[Get started](https://github.com/wetware/ww/blob/HEAD/doc/tutorials/first-host.md) · [Documentation](https://docs.wetware.run/) · [Architecture map](https://wetware.github.io/ww/) · [Changelog](https://github.com/wetware/ww/blob/HEAD/CHANGELOG.md)

Wetware is a peer-to-peer operating system for AI agents and their tools.
It runs programs in WebAssembly processes called **Cells**. A Cell can call
a service on another machine using the same interface it uses locally.

Suppose two agents share a dictionary. One curates the entries. The other
looks up words using a tool it just generated. You can give that tool a
reference to the dictionary with only `lookup` enabled. Even if the tool
passes the reference to another Cell, the recipient still can't edit entries
through it.

That reference is a **capability**. It tells a program which service to call
and gives it permission to perform specific operations.
