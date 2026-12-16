---
repo: "hupe1980/asx"
name: "asx"
description: "📦 AS2 and AS4 B2B messaging for Rust — async-native, memory-safe, and fail-closed by default."
readmeQualityOk: true
url: "https://github.com/hupe1980/asx"
homepage: "https://hupe1980.github.io/asx/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["as2", "as4", "b2b", "edi", "ebms3", "edelivery", "peppol", "rust"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-05-17T05:42:51Z"
lastCommitAt: "2026-12-16T14:43:36Z"
lastReleaseAt: "2026-12-16T11:19:27Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 84
undervaluedScore: 53
maintainers: ["hupe1980"]
openGraphImageUrl: "https://opengraph.githubassets.com/157291793ef9e07be5297d1a740ce7de89cd8866fd94997d8ea032e38594d115/hupe1980/asx"
---

# asx

**AS2 and AS4 B2B messaging for Rust: async, memory-safe, and strict by default.**

`asx` implements [AS2 (RFC 4130)](https://www.rfc-editor.org/rfc/rfc4130) and
[AS4 (OASIS ebMS3 / eDelivery)](https://docs.oasis-open.org/ebxml-msg/ebms/v3.0/profiles/AS4-profile/v1.0/)
for the networks that use them: the German energy market (BDEW AS4-Profil 1.2,
and AS2 under the *Regelungen zum Übertragungsweg* 1.11), Peppol, eDelivery
AS4 1.15, ENTSOG 3.6, and classic AS2 trading partners.

It is an **embeddable library**, not a gateway: no container, no database, no
JVM. You get the protocol and the cryptography; storage, keys and deployment
stay yours.

📖 **[Documentation](https://hupe1980.github.io/asx)** ·
🦀 **[API reference](https://docs.rs/asx)** ·
📋 **[Changelog](https://github.com/hupe1980/asx/blob/HEAD/CHANGELOG.md)** ·
🔀 **[Migrating](https://hupe1980.github.io/asx/docs/migration/)**

---

## Install

```toml
[dependencies]
asx = "0.24"
```

Features are additive and none changes security behaviour:
