---
repo: "hupe1980/krafka"
name: "krafka"
description: "🦀 Krafka - A pure Rust, async-native Apache Kafka client designed for high performance, safety, and ease of use."
readmeQualityOk: true
url: "https://github.com/hupe1980/krafka"
homepage: "https://hupe1980.github.io/krafka/"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["client", "kafka", "rust", "redpanda", "apache-kafka", "async", "tokio"]
stars: 35
forks: 11
openIssues: 1
closedIssues: 16
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-02-06T17:46:16Z"
lastCommitAt: "2026-12-15T16:59:30Z"
lastReleaseAt: "2026-04-30T17:39:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 56
maintainers: ["hupe1980", "FalkWoldmann", "paddor"]
openGraphImageUrl: "https://opengraph.githubassets.com/3408fb9f18bf768a486e1ceb72d1c3a8d83392a2a24348eb97bd83e249a079da/hupe1980/krafka"
---

# 🦀 krafka

krafka is an async Apache Kafka client for Rust and Tokio. It supports Kafka
3.9+, transactions, consumer groups, share groups and cluster administration.
Protocol support is checked against
Apache Kafka 4.4.0.

## 🚀 Quick start

From a checkout, run a complete round trip against the in-process test broker.
It needs no Docker, credentials or Kafka installation.

```sh
cargo run --locked --example fake_broker --features test-broker
```

Look for `received order 1001 created at offset 0, committed next offset 1`.
The [example](https://github.com/hupe1980/krafka/blob/HEAD/examples/fake_broker.rs) also drops an acknowledgement and
checks that the retried order appears only once. Keep `test-broker` in your
development dependencies.

### Connect to a real cluster

Start Kafka on `localhost:9092` and create the `orders` topic. In your application run

```sh
cargo add krafka
cargo add tokio --features full
```
