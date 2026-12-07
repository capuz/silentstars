---
repo: "Toflar/FastSet"
name: "FastSet"
description: "Provides the means to create memory-efficient precompiled sets with very fast fingerprint lookups"
readmeQualityOk: true
url: "https://github.com/Toflar/FastSet"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-01-15T13:45:15Z"
lastCommitAt: "2026-12-07T10:29:41Z"
lastReleaseAt: "2026-12-07T10:30:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 36
maintainers: ["Toflar"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd2cc43ea9646f38507640431948fdb479fcd9aafa58898fee5cbeec1f05489b/Toflar/FastSet"
---

# FastSet

**FastSet** is a tiny, read-only, memory-efficient membership set for PHP.

It answers exactly one question:

> Does this string exist in my set?

…and it does so **very fast** and with **very little memory**, even for large sets.

---

## Why FastSet exists

PHP’s native arrays are extremely fast for lookups, but they are also **very memory-hungry**.  
Storing large dictionaries (100k+ strings) quickly becomes impractical, especially when you need multiple sets at once.

FastSet is designed for cases where:

- The dictionary is **static** (no inserts, deletes, or updates).
- You only need **`has(string $entry): bool`**.
- **Memory usage matters**.
- Lookup speed must be **predictable and fast**.

Typical use cases:
- Linguistic dictionaries (e.g. word decomposition)
- Large allow/deny lists
- Static vocabularies
- Read-only validation sets

---

## Design overview

FastSet uses a **sorted fingerprint blob** instead of storing the original strings.
