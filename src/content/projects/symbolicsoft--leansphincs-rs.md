---
repo: "symbolicsoft/leansphincs-rs"
name: "leansphincs-rs"
description: "Secure, performant, small-footprint implementation of leanSPHINCS in Rust."
readmeQualityOk: true
url: "https://github.com/symbolicsoft/leansphincs-rs"
homepage: "https://symbolic.software/blog/2026-12-10-leansphincs/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [60, 37]
topics: ["ethereum", "post-quantum", "post-quantum-cryptography", "post-quantum-signature", "sphincs"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-10T07:55:30Z"
lastCommitAt: "2026-12-15T09:52:14Z"
lastReleaseAt: "2026-12-10T09:20:50Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 68
undervaluedScore: 29
maintainers: ["nadimkobeissi"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd8adacf6402ec49152227010075999e62e821cc4965b26ad3276e33d7fc1198/symbolicsoft/leansphincs-rs"
---

# leansphincs

A Rust implementation of leanSPHINCS, a stateless hash-based signature scheme for Ethereum,
specified and proved secure in Lean 4 in [ethereum/lean-sphincs](https://github.com/ethereum/lean-sphincs).

- **Small:** ~800 lines of code that closely follow the specification definition by definition.
- **`no_std` friendly:** Verification has no dependencies and does not allocate. Signing requires
  `alloc` (and `zeroize`); enabling `std` parallelizes key generation across all available CPU cores.
- **No `unsafe`:** Enforced crate-wide with `#![forbid(unsafe_code)]`.
- **Spec-tested:** Matches the Lean specification's test vectors byte for byte for both keys and
  signatures.

> **Warning:** The leanSPHINCS scheme is still under audit and may change.
