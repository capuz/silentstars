---
repo: "laravel-chronicle/core"
name: "core"
description: "Chronicle - Verifiable Audit Logging and Append-Only Audit Trails for Laravel."
readmeQualityOk: true
url: "https://github.com/laravel-chronicle/core"
homepage: "https://laravel-chronicle.dev/"
language: "PHP"
languages: ["PHP"]
languagePcts: [98]
topics: ["append-only", "audit-log", "audit-trail", "cryptography", "event-log", "hash-chain", "laravel", "security"]
stars: 128
forks: 9
openIssues: 11
closedIssues: 137
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-03-04T08:31:48Z"
lastCommitAt: "2026-12-12T18:57:56Z"
lastReleaseAt: "2026-05-08T15:05:16Z"
status: "thriving"
tags: ["funded"]
healthScore: 97
undervaluedScore: 39
maintainers: ["ntoufoudis", "hackable", "allcontributors[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/def8b695ddf54dcbb7901e1474b866477efa764a506c58124f972ff339665daa/laravel-chronicle/core"
fundingLinks: ["GITHUB:https://github.com/ntoufoudis"]
discussionCount: 9
---

# Chronicle – Verifiable Audit Logging for Laravel

⭐ If you find Chronicle useful, please consider starring the repository.

**Chronicle** is a cryptographically verifiable audit ledger for Laravel.

Unlike traditional activity log packages, Chronicle records events in an **append-only ledger protected by hash chaining**, allowing audit history to be **verified for tampering**.

Chronicle is designed for systems that require reliable audit trails such as:

- security logging
- financial systems
- compliance and regulatory reporting
- forensic analysis
- operational observability

📚 **Full documentation:** https://laravel-chronicle.dev

---

## Why Chronicle?

Most activity-log packages store events in a database table. Those records can usually be modified, deleted, or reordered - which makes them unreliable for security auditing or compliance.

Chronicle takes a different approach. Events are recorded in an **append-only ledger protected by cryptographic hashing**, and each entry is linked to the previous one through a **hash chain**. If any entry is modified, deleted, or reordered, ledger verification fails. This makes Chronicle logs **tamper-detectable**.
