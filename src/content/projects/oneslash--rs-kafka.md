---
repo: "oneslash/rs-kafka"
name: "rs-kafka"
description: "Rust client for Apache Kafka"
readmeQualityOk: true
url: "https://github.com/oneslash/rs-kafka"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 21
recentReleases: 3
createdAt: "2025-12-13T15:49:59Z"
lastCommitAt: "2026-12-20T14:53:14Z"
lastReleaseAt: "2026-12-20T08:40:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 70
maintainers: ["oneslash"]
openGraphImageUrl: "https://opengraph.githubassets.com/b428b7e20416c966847a502a4df4a64598dd40116e38c4ffcff4e5d9cfea62c5/oneslash/rs-kafka"
---

# Kafkang – Kafka Rust Client

## Project Status

**kafkang** is an actively maintained fork of the original `kafka-rust` crate, modernized for **Rust 2024** and Apache Kafka 3.x–4.x clusters, hosted at https://github.com/oneslash/rs-kafka.

Key capabilities:

- **Modern Kafka wire protocol:** KIP-482 flexible encodings, KIP-516 Topic IDs, dynamic per-broker `ApiVersions` (v3–v4) negotiation, topic delete-and-recreate recovery, and the full Apache Kafka 4.4 error table.
- **Full compression codec support (all enabled by default):** `NONE`, `GZIP`, `SNAPPY` (Xerial), `LZ4`, and `ZSTD`, with configurable per-partition `max_decompressed_bytes` limits (default 64 MiB) to guard against decompression bombs.
- **Complete RecordBatch v2 data-plane interoperability:**
  - Record headers (KIP-82) on produce and consume, preserving wire order, duplicate keys, and `null` vs empty values.
  - Per-record timestamps on produce and consume (`CreateTime` and broker-assigned `LogAppendTime`), plus `ListOffsets` timestamp queries (`FetchOffset::ByTime`).
  - Explicit `Option<&[u8]>` keys and values on consumed messages, cleanly distinguishing Kafka `null` tombstones from empty (`&[]`) payloads.
