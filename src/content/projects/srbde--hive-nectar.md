---
repo: "srbde/hive-nectar"
name: "hive-nectar"
description: "🍯 Nectar -  Hive Python SDK"
readmeQualityOk: true
url: "https://github.com/srbde/hive-nectar"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["blockchian", "hive", "python3"]
stars: 11
forks: 2
openIssues: 3
closedIssues: 19
watchers: 1
contributors: 33
recentReleases: 0
createdAt: "2025-03-11T12:46:13Z"
lastCommitAt: "2026-12-28T16:12:59Z"
lastReleaseAt: "2025-12-24T11:09:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 62
maintainers: ["TheCrazyGM", "brianoflondon", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d5ea901f605cad3d49c5de28131c7e83c02e56954c2cce33bfd15341a8b8b00/srbde/hive-nectar"
---

# 🍯 Nectar

**The modern Python library for the Hive blockchain. Built for production. Made to last.**

`beem` built the foundation of Python development on Hive — but it carries a decade of legacy: unmaintained cryptography, filesystem assumptions that break in containers, and a sprawling API surface held together by history. Nectar is its opinionated spiritual successor, rebuilt from the ground up for security, resilience, and the environments developers actually deploy to today.

If you are using `beem`, Nectar is where you go next.

---

---

## Why Nectar?

Three problems that break `beem` in modern deployments — and how Nectar solves them.

### 🔒 Cryptography You Can Trust

Nectar strips out `python-ecdsa`, `pycryptodomex`, and `scrypt` entirely — unmaintained libraries that represent real supply-chain risk in production systems. In their place:
