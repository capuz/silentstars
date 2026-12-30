---
repo: "laminardb/laminardb"
name: "laminardb"
description: "Open-source streaming SQL engine written in Rust using Apache Arrow and DataFusion. Supports continuous queries,  temporal stream joins, tumbling/session windows, and CDC/Kafka connectors. Lightweight, embeddable, and sub-microsecond latency"
readmeQualityOk: true
url: "https://github.com/laminardb/laminardb"
homepage: "https://laminardb.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 54
forks: 5
openIssues: 0
closedIssues: 51
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-01-21T17:39:41Z"
lastCommitAt: "2026-12-30T11:06:20Z"
lastReleaseAt: "2026-12-27T00:46:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 58
maintainers: ["sujitn"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1139234119/21c14bff-05f1-46b9-b0f9-fa9cae898789"
discussionCount: 2
---

# LaminarDB

**Streaming SQL that keeps its answers current.**

LaminarDB is a streaming SQL engine written in Rust. It reads events from Kafka, NATS, message
queues, files and lakehouse tables, and it follows PostgreSQL and MongoDB through their change
streams. You write ordinary SQL, and LaminarDB keeps each result up to date as events arrive.
Results go to a sink, to live subscribers, or into materialised views that you query like
tables. The same engine runs inside a Rust program, as a single server, or as a cluster.
