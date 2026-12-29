---
repo: "Cyphrme/Coz"
name: "Coz"
description: "Coz: A Modern Cryptographic JSON Specification"
readmeQualityOk: true
url: "https://github.com/Cyphrme/Coz"
homepage: "https://cyphr.me/coz"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["authentication", "cryptography", "json", "auth", "login", "jwt", "es256", "es384", "es512", "ed25519"]
stars: 134
forks: 7
openIssues: 2
closedIssues: 33
watchers: 6
contributors: 5
recentReleases: 1
createdAt: "2021-06-08T16:34:29Z"
lastCommitAt: "2026-12-29T22:53:18Z"
lastReleaseAt: "2026-12-11T23:46:59Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 97
undervaluedScore: 47
maintainers: ["ZamicolWorker", "zamicol"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/375077534/29ce3ed2-308b-4ea3-af99-87be9072cf89"
discussionCount: 1
---

[Try Coz out!](https://cyphr.me/coz)

[Presentation][Presentation]

# Coz
**Coz** is a cryptographic JSON messaging specification that uses digital
signatures and hashes to ensure secure, human-readable, and interoperable
communication.

### Example Coz
```JSON
{
  "pay": {
    "msg": "Coz is a cryptographic JSON messaging specification.",
    "alg": "ES256",
    "now": 1623132000,
    "tmb": "U5XUZots-WmQYcQWmsO751Xk0yeVi9XUKWQ2mGz6Aqg",
    "typ": "cyphr.me/msg/create"
  },
  "sig": "6PGc7F7QKZW7Det4HDHOv7OUZPm8CWdG9GcxYIfu27NsOI-d3MYPf7nl8T-0NZlQJF6CYZiPDwfpXCo_WvTuoA"
}
```

### Coz Design Goals
1. Idiomatic JSON
2. Human readable
3. Limited scope
4. Provide defined cipher suites

See also [the Coz philosophy](#the-coz-philosophy-of-abstraction)

### Coz Fields
Coz defines standard fields for the objects `pay`, `key`, and `coz`.
Applications may include additional fields as desired.
