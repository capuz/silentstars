---
repo: "hupe1980/krafka"
name: "krafka"
description: "🦀 Krafka - A pure Rust, async-native Apache Kafka client designed for high performance, safety, and ease of use."
readmeQualityOk: true
url: "https://github.com/hupe1980/krafka"
homepage: "https://hupe1980.github.io/krafka/"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["client", "kafka", "rust", "redpanda", "apache-kafka", "async", "tokio"]
stars: 35
forks: 11
openIssues: 1
closedIssues: 16
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-02-06T17:46:16Z"
lastCommitAt: "2026-12-16T14:45:46Z"
lastReleaseAt: "2026-04-30T17:39:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 56
maintainers: ["hupe1980", "paddor", "FalkWoldmann"]
openGraphImageUrl: "https://opengraph.githubassets.com/3408fb9f18bf768a486e1ceb72d1c3a8d83392a2a24348eb97bd83e249a079da/hupe1980/krafka"
---

# krafka

**krafka is a pure-Rust Apache Kafka client for Tokio**, and a Rust
alternative to rust-rdkafka that links neither librdkafka nor OpenSSL. It has
an idempotent and transactional (exactly-once) producer, consumer groups with
the classic and KIP-848 protocols, share groups (KIP-932), an admin client,
and an in-process fake broker for tests. It supports Apache Kafka 3.9+ and
Redpanda, tracked against Apache Kafka 4.4.0. The same client ships to Python as the
[`krafka` package](https://pypi.org/project/krafka/) for asyncio.
