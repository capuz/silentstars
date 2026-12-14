---
repo: "sujalmallick/pqc-migration-skill"
name: "pqc-migration-skill"
description: "Post-quantum cryptography (PQC) audit & migration Agent Skill: scans RSA, ECDSA, ECDH, DH, and Ed25519, probes TLS 1.3 X25519MLKEM768, and builds NIST ML-KEM / ML-DSA migration plans."
readmeQualityOk: true
url: "https://github.com/sujalmallick/pqc-migration-skill"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skill", "agent-skills", "agentic-ai", "antigravity", "claude-code", "cryptography", "cursor", "postquantumcryptography", "pqc", "python"]
stars: 23
forks: 25
openIssues: 29
closedIssues: 73
watchers: 1
contributors: 18
recentReleases: 3
createdAt: "2026-12-06T14:32:44Z"
lastCommitAt: "2026-12-14T09:52:13Z"
lastReleaseAt: "2026-12-11T09:53:16Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 58
maintainers: ["sujalmallick", "jay23606", "hasan2733"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1485862660/c85bd5a3-a5f8-4506-b1da-e7c1bf521f52"
discussionCount: 2
---

---

## Problem Addressed

Generic coding agents asked to audit a repository for post-quantum readiness often:
1. Flag **symmetric crypto** (`HS256`, `AES-256`, `bcrypt`) as quantum-vulnerable false alarms.
2. Mix up **urgent confidentiality** ("harvest now, decrypt later" in TLS key exchange or RSA-OAEP data encryption) with **less-urgent authentication** (short-lived JWTs or public TLS certificates).
3. **Overclaim** ("quantum-safe") when only TLS key exchange is hybrid (`X25519MLKEM768`) while certificates remain RSA/ECDSA.

`pqc-migration` provides a heuristic regex repo scanner, a live `openssl` TLS probe, strict anti-overclaiming rules, and concrete server/code replacement recipes.

The ECC key inventory includes PyCryptodome's `Crypto.PublicKey.ECC` module
and `from Crypto.PublicKey import ECC` imports. A bare `ECC.generate()` from
an unrelated module does not identify a cryptographic dependency.

---
