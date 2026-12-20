---
repo: "brmmm3/zar-rs"
name: "zar-rs"
description: "High-performance archive(r) written in Rust with language bindings for C, C++, C#, Go, Java, Python, Lua, Swift and node.js"
readmeQualityOk: true
url: "https://github.com/brmmm3/zar-rs"
homepage: "https://brmmm3.github.io/zar-rs/"
language: "Rust"
languages: ["Rust"]
languagePcts: [71]
topics: ["archive", "c", "go", "java", "pyo3", "python", "rust", "zip"]
stars: 99
forks: 10
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-10-26T12:32:48Z"
lastCommitAt: "2026-12-20T14:55:29Z"
lastReleaseAt: "2026-11-27T20:55:38Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 40
maintainers: ["brmmm3"]
openGraphImageUrl: "https://opengraph.githubassets.com/593b7ffa9ba8db674bfe6866de6bac1c7381665030659a5176c1666e141ad66f/brmmm3/zar-rs"
fundingLinks: ["GITHUB:https://github.com/brmmm3"]
---

# ZAR

**ZAR is a modern archive format and toolkit for fast, versioned, and verifiable
file storage.** It is written in Rust and includes a reusable archive library,
CLI, desktop manager, virtual filesystem, network tools, and language bindings.

## What makes ZAR different

- **Fast and space-efficient:** parallel Zstandard compression, deduplication
  of matching files within an operation, and block-level random access. When
  adding to an archive, matching files can also reuse content from compatible
  earlier commits.
- **Versioned archives:** add and remove files as commits; inspect or restore
  earlier states until history is explicitly compacted or removed.
- **Verified and protected:** per-block checksums, recovery scans, and optional
  authenticated encryption with AES-256-GCM or ChaCha20-Poly1305.
- **One shared engine:** CLI, GUI, bindings, and streaming tools use the same
  Rust archive implementation.
- **Flexible workflows:** import and export common archive formats, search
  without extracting, mount read-only, and transfer files over a network.
