---
repo: "hit-box/hitbox"
name: "hitbox"
description: "Async caching framework for Rust with Tower middleware, stale-while-revalidate, dogpile prevention, and pluggable backends (Moka, Redis, FeOxDB)"
readmeQualityOk: true
url: "https://github.com/hit-box/hitbox"
homepage: "https://blog.hitbox.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["cache-backend", "cache", "rust", "axum", "tokio", "distributed-cache", "in-memory-cache", "reqwest", "caching", "redis"]
stars: 155
forks: 10
openIssues: 26
closedIssues: 88
watchers: 8
contributors: 7
recentReleases: 0
createdAt: "2021-04-28T19:54:31Z"
lastCommitAt: "2026-12-29T17:36:21Z"
lastReleaseAt: "2026-02-09T10:54:13Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 93
undervaluedScore: 43
maintainers: ["singulared", "AndreyErmilov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/362590424/5994fb82-cb65-4419-900a-12a3744db8b7"
---

# Hitbox

> `main` holds unreleased changes and may differ from the published crates. See [docs.rs](https://docs.rs/hitbox) for the released version; 0.2.x fixes land on the [`release-0.2.x`](https://github.com/hit-box/hitbox/tree/release-0.2.x) branch.

Highly customizable async caching framework for Rust designed for high-performance applications.

Protocol-agnostic async core + first-class HTTP support via hitbox-http. Pluggable backends from in-memory to distributed solutions such as Redis. Built on tower, works with any tokio-based service.
