---
repo: "PQBlocks/cbom-scanner"
name: "cbom-scanner"
description: "Cryptography inventory scanner: finds classical and post-quantum algorithms in source code or a TLS endpoint and writes a CycloneDX 1.6 CBOM, a SARIF 2.1.0 report and a readiness grade."
readmeQualityOk: true
url: "https://github.com/PQBlocks/cbom-scanner"
homepage: "https://docs.pqblocks.org/packages/scan/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cbom", "cnsa-2-0", "crypto-inventory", "cyclonedx", "post-quantum", "pqblocks", "pqc", "python", "sarif", "scanner"]
stars: 1
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-25T19:04:09Z"
lastCommitAt: "2026-12-27T15:43:06Z"
lastReleaseAt: "2026-12-09T14:33:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 58
undervaluedScore: 21
maintainers: ["MrGovindDubey"]
openGraphImageUrl: "https://opengraph.githubassets.com/c479e70a46f4f206bc98c4ecf66fbc2bfed991dd7557ab52c2acc2d5d20f0103/PQBlocks/cbom-scanner"
discussionCount: 1
promoted: true
---

# pqblocks-scan

Cryptography inventory scanner for the post-quantum transition. It finds classical and post-quantum algorithms in source code (Python by syntax tree, other languages by pattern) and in a live TLS endpoint's negotiated cipher suite. It then writes a **CycloneDX 1.6** CBOM (Cryptography Bill of Materials), a **SARIF 2.1.0** report and an A–F readiness grade.
Use it to get a first inventory of where RSA, ECC, MD5, SHA-1, AES, ML-KEM and ML-DSA appear in a code base, and to gate CI on it.
It follows CycloneDX 1.6 (`specVersion: "1.6"`), OASIS SARIF 2.1.0, the CNSA 2.0 and NIST IR 8547 transition timelines, and the CARS readiness score (Costa, IACR ePrint 2026/1467).

> **Strict audit guarantee:** Files the CLI cannot read or parse are reported as scan errors and the CLI exits with code 2. The CBOM validates against the official CycloneDX 1.6 JSON schema (tests/test_cbom_schema.py). Read [Limitations](#limitations) for details.

```bash
pip install git+https://github.com/PQBlocks/cbom-scanner
```
