---
repo: "theQRL/go-qrllib"
name: "go-qrllib"
description: "Go implementation of the Quantum Resistant Ledger (QRL) cryptographic library"
readmeQualityOk: true
url: "https://github.com/theQRL/go-qrllib"
homepage: "https://theqrl.org"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["dilithium", "go", "golang", "ml-dsa-87", "qrl", "sphincs-plus", "zond"]
stars: 10
forks: 15
openIssues: 1
closedIssues: 5
watchers: 3
contributors: 9
recentReleases: 5
createdAt: "2022-06-27T05:53:45Z"
lastCommitAt: "2027-01-02T10:43:26Z"
lastReleaseAt: "2026-12-31T11:48:05Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 91
undervaluedScore: 93
maintainers: ["jplomas", "cyyber", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9cc26d48b53df7384a1d363a1d2eaefce9013d1fe6aef37a90dd3f187f6098e8/theQRL/go-qrllib"
---

# go-qrllib

Go implementation of the Quantum Resistant Ledger (QRL) cryptographic library.

## Overview

go-qrllib provides post-quantum cryptographic signature schemes — plus an
ML-KEM-1024 key-encapsulation primitive — for the QRL blockchain and
general-purpose applications requiring quantum-resistant security.

### Supported Algorithms

| Algorithm | Type | Standard | Use Case |
| --- | --- | --- | --- |
| **ML-DSA-87** | Lattice-based | FIPS 204 | Primary recommended algorithm |
| **SPHINCS+-256s** | Hash-based | SPHINCS+ submission (pre-FIPS 205) — see SPHINCS+ notes | Stateless primitive; wallet path gated pending QRL's SLH-DSA parameter-set choice |
| **XMSS** | Hash-based | Pre-standardisation; see XMSS notes | QRL v1 → v2 migration |
| **ML-KEM-1024** | Lattice-based (KEM) | FIPS 203 | Key-encapsulation primitive (not a signature); `crypto/mlkem1024`, not wallet-integrated |
| **Falcon-1024** | Lattice-based (NTRU) | Falcon round-3 submission (pre-FIPS 206) — see Falcon notes | Signature primitive, `crypto/falcon1024` |

---

## CRITICAL: XMSS Statefulness Warning

> **XMSS is a STATEFUL signature scheme. Improper use can lead to COMPLETE
> LOSS OF SECURITY.**
