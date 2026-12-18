---
repo: "AsterCommunity/AsterForge"
name: "AsterForge"
description: "AsterCommunity's shared Rust service kernel: product-neutral mechanisms for databases, auth, the mail outbox, audit, background tasks, runtime lifecycle and transport, used by AsterDrive and AsterYggdrasil."
readmeQualityOk: true
url: "https://github.com/AsterCommunity/AsterForge"
homepage: "https://forge.astercosm.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["actix-web", "audit-log", "background-tasks", "cache", "configuration", "metrics", "observability", "openapi", "rust", "rust-workspace"]
stars: 9
forks: 6
openIssues: 35
closedIssues: 354
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-06-24T03:31:32Z"
lastCommitAt: "2026-12-18T21:21:07Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 98
undervaluedScore: 64
maintainers: ["AptS-1547"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d8a48c0315c880964aacee8528bcb90bc68bd3d6a350b94fbc87234165934b1/AsterCommunity/AsterForge"
discussionCount: 0
---

AsterCommunity's shared Rust service kernel.
  Product-neutral mechanisms for storage, auth, mail, background tasks, runtime lifecycle and transport, used by AsterDrive, AsterYggdrasil and other Aster services.

  English | <a href="README.zh.md">中文</a>

## What is AsterForge?

AsterForge is a workspace of Rust crates that holds the infrastructure every Aster service needs and that is easy to get subtly wrong: database correctness, authentication primitives, the mail outbox, background tasks and leases, and the runtime lifecycle that starts and stops them in order. Products such as AsterDrive and AsterYggdrasil build on it instead of keeping their own copies.

Forge holds mechanisms, not product semantics. Permissions, user-facing API behaviour, product entities, task payloads, audit action enums and business repositories stay in the product repositories. Forge provides the parts several products need in the same form: shared tables and their stores, retry, claim and lease rules, and cross-process coordination.
