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
stars: 37
forks: 10
openIssues: 1
closedIssues: 19
watchers: 1
contributors: 9
recentReleases: 10
createdAt: "2026-02-06T17:46:16Z"
lastCommitAt: "2027-01-02T10:40:34Z"
lastReleaseAt: "2026-12-29T14:25:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 63
maintainers: ["hupe1980", "paddor", "FalkWoldmann"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f07ef9db16fd90ae0f8c54feead7b3013601ff9822ddd34d98ee35a1a0bc080/hupe1980/krafka"
---

# krafka

**krafka is a pure-Rust Apache Kafka client for Tokio.** Produce records,
run Kafka transactions, join classic or KIP-848 consumer groups, acknowledge
individual records with share groups, and administer topics without librdkafka.

Supports Apache Kafka 3.9+ and Redpanda. Protocol coverage tracks
Apache Kafka 4.4.0.
For Python asyncio, install [krafka from PyPI](https://pypi.org/project/krafka/).

## Why krafka

- **No librdkafka, no OpenSSL.** TLS is rustls, with post-quantum key exchange
  by default. The build needs Rust and a C compiler.
- **Untrusted responses stay bounded.** `unsafe_code`, `panic`, `unwrap` and
  `expect` are denied crate-wide; a malformed frame is a `KrafkaError`, and
  every allocation from a response is bounded.
- **Acknowledged means written.** The idempotent producer is the default, a
  retry cannot reorder a partition, and `DeliveryTimeout { possibly_written }`
  says whether a timed-out record may be in the log.
- **Outages retry, refusals stop.** A broker, DNS or identity-provider outage
  is retried inside the client. A refused credential or a missing ACL reaches
  your code as an error with the broker's code, never as an idle topic.
