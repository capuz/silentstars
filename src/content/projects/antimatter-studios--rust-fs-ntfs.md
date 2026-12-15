---
repo: "antimatter-studios/rust-fs-ntfs"
name: "rust-fs-ntfs"
description: "Pure-Rust NTFS filesystem driver with a C ABI (fs_ntfs_*) for FFI from Swift, C, Go, etc."
readmeQualityOk: true
url: "https://github.com/antimatter-studios/rust-fs-ntfs"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["library", "filesystem"]
stars: 8
forks: 1
openIssues: 16
closedIssues: 808
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-04-18T12:17:40Z"
lastCommitAt: "2026-12-15T21:39:24Z"
lastReleaseAt: "2026-10-14T01:49:02Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 98
undervaluedScore: 68
maintainers: ["christhomas"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a6357f7ea2db7bc3e4b4c9fb1b3d70594806bf6e650180f083307c3a07678ee/antimatter-studios/rust-fs-ntfs"
---

# rust-fs-ntfs — pure-Rust NTFS driver

A pure-Rust read/write NTFS driver, dual-licensed Apache-2.0 / MIT,
with no kernel dependencies and no FFI to a C-language NTFS library.
The crate ships a stable C ABI (`fs_ntfs_*`) so it can be linked
from C, C++, Go (via cgo), Swift, or any other language with FFI.
Mount + write of freshly-formatted volumes is validated end-to-end
against Microsoft's `chkdsk` running on real Windows VMs — that's
the test contract, not byte-equivalence with any third-party tool.

## Three complementary Rust APIs

The Rust interface separates ordinary filesystem use, forensic interpretation, and
volume I/O. All three use the same existing NTFS decoders and storage transport;
the C ABI, command-line tools, and legacy `facade` remain compatible.
