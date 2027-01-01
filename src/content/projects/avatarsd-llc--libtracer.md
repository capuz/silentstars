---
repo: "avatarsd-llc/libtracer"
name: "libtracer"
description: "Lightweight zero-copy decentralized graph-based networking protocol for AI era"
readmeQualityOk: true
url: "https://github.com/avatarsd-llc/libtracer"
homepage: "https://libtracer.avatarsd.com/"
language: "C++"
languages: ["C++"]
languagePcts: [82]
stars: 5
forks: 0
openIssues: 238
closedIssues: 1134
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2025-03-03T13:50:36Z"
lastCommitAt: "2026-12-31T01:31:46Z"
lastReleaseAt: "2026-12-30T18:35:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 96
undervaluedScore: 88
maintainers: ["claude", "AvatarSD"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e00eaa431459c7441d1f13deade85fd97fd22b4b687c97777e68a69b30c0d41/avatarsd-llc/libtracer"
discussionCount: 0
postedAt: "2026-08-14T05:19:31.863Z"
---

# libtracer

**A decentralized, zero-copy, graph-based pub/sub protocol — one wire format from a 16 KB microcontroller to a GPU host, across vendors and transports.**

libtracer is the C++ reference implementation of **Tracer**, a protocol for distributed state and messaging. A node is a graph of addressable **vertices**, and the same TLV bytes are the wire encoding, the in‑memory value *and* the graph node, so publishing moves **zero bytes** (a refcount bump) and any node can route or relay another node's state without understanding it. It runs on Linux, on ESP‑IDF and on bare‑metal microcontrollers; a Rust and a TypeScript core speak the same bytes.

**The top use case: a fast board‑to‑board link with the remote graph mounted.** Node A links to node B, and B's whole graph appears under a path on A (`/net/<module>/b/…`). A binds its own sink to B's source, and reads and writes B's vertices by path; every hop is one self‑routing frame. **[Two nodes, one value](https://libtracer.avatarsd.com/docs/examples/two-nodes-one-value.html)** walks it with a program CI builds and runs.

**Three cornerstones** hold everywhere in the library:
