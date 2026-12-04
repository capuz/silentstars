---
repo: "crabnebula-dev/moduletto"
name: "moduletto"
description: "Pretty Fast Modulus Math for pqc"
readmeQualityOk: true
url: "https://github.com/crabnebula-dev/moduletto"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["kem", "modulus", "postquantum-crypto", "pqc", "rust"]
stars: 16
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-01T16:30:13Z"
lastCommitAt: "2026-12-04T20:25:13Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 84
undervaluedScore: 46
maintainers: ["denjell-crabnebula", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f08e3e6a8fe4986f6a6d4f6ca9d00d3fee1b57f32bd0875abea5227a190ce733/crabnebula-dev/moduletto"
---

# Moduletto Native Smart

Optimized rust-based modular arithmetic and NTT for lattice cryptography. Includes ML-KEM-512, ML-KEM-768 and ML-KEM-1024 (FIPS 203) with an ARM64 NEON-accelerated int16 NTT in constant time, pure ML-DSA-65 and ML-DSA-87 (FIPS 204) signatures, pure SLH-DSA-SHAKE-256s and SLH-DSA-SHAKE-256f (FIPS 205, the standardised SPHINCS+) signatures, as WASM, and with optional no_std. The `kem`, `dsa` and `slh` modules need the `std` feature (on by default); the no_std builds provide the modular arithmetic and NTT only.

| NIST security category | KEM | Lattice signature | Hash-based signature |
|---|---|---|---|
| 1 | `kem::ml_kem_512` | | |
| 3 | `kem::ml_kem_768` | `dsa::ml_dsa_65` | |
| 5 | `kem::ml_kem_1024` | `dsa::ml_dsa_87` | `slh::slh_dsa_shake_256s`, `slh::slh_dsa_shake_256f` |

## ML-KEM API

`moduletto::kem::ml_kem_512`, `moduletto::kem::ml_kem_768` and
`moduletto::kem::ml_kem_1024` (feature `std`, on by default) have the same
functions:
