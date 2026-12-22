---
repo: "Abbas-coding/quantumpatch"
name: "quantumpatch"
description: "Find and fix quantum-vulnerable cryptography. Scanner, CBOM, SARIF, auto-fix PRs, MCP server."
readmeQualityOk: true
url: "https://github.com/Abbas-coding/quantumpatch"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [76, 21]
stars: 6
forks: 2
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-16T18:33:38Z"
lastCommitAt: "2026-12-22T20:19:34Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 80
undervaluedScore: 43
maintainers: ["Abbas-coding", "dependabot[bot]", "mubeen200"]
openGraphImageUrl: "https://opengraph.githubassets.com/d557b2c1e69b6a8b8d9fbbe669aa4c5beb56981a224d598a3035f261c719b2c6/Abbas-coding/quantumpatch"
---

# QuantumPatch

**Find and fix quantum-vulnerable cryptography in your code — before "harvest now, decrypt later" makes it a breach.**

QuantumPatch scans a codebase for cryptography that quantum computers will break (RSA, ECDH/ECDSA, DH, Ed25519)
and classical cryptography that is already weak (MD5, SHA-1, DES/3DES, RC4, AES-ECB, legacy TLS,
non-cryptographic randomness). It combines AST analysis (Python `ast`; optional Tree-sitter for JS/TS,
Java/Kotlin, Go, C#, and C/C++), regex rules (PHP, Ruby, and other languages), structured config parsers
(nginx, Terraform/HCL, Kubernetes/Helm YAML), PEM/SSH key and certificate inspection, and manifest/dependency
auditing.

Each finding is scored by harvest-now-decrypt-later risk, grouped into migration waves, exported to a
full-inventory CycloneDX 1.6 cryptographic bill of materials (CBOM) and SARIF, and mapped to a fix tier. It
also includes a live TLS 1.3 and hybrid key-exchange (`X25519MLKEM768`) endpoint probe.
