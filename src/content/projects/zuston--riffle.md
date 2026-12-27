---
repo: "zuston/riffle"
name: "riffle"
description: "Rust based high-performance Apache Uniffle shuffle-server"
readmeQualityOk: true
url: "https://github.com/zuston/riffle"
homepage: "http://uniffle-rust.github.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["bigdata", "grpc", "rust", "shuffle", "spark", "uniffle"]
stars: 77
forks: 8
openIssues: 99
closedIssues: 170
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2024-05-28T07:01:04Z"
lastCommitAt: "2026-12-27T15:39:39Z"
lastReleaseAt: "2025-03-19T02:44:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 46
maintainers: ["zuston", "wForget"]
openGraphImageUrl: "https://opengraph.githubassets.com/12a3733154c3e29fff601d61fb3760b6ff0d2f27459c0723d686107120efd416/zuston/riffle"
---

# Riffle

A high-performance, fully compatible implementation of the [Apache Uniffle](https://github.com/apache/uniffle) shuffle server.

> This project is **production-ready** and has been extensively deployed to support iQIYI’s hyperscale Spark workloads,
> handling nearly **16 petabytes** of data daily at a throughput of __580+ gigabytes per second__.

#### Environment

| type                | description                                                             |
|---------------------|:------------------------------------------------------------------------|
| Software            | Uniffle 0.8.0 / Hadoop 3.2.2 / Spark 3.1.2                              |
| Hardware            | Machine 96 cores, 512G memory, 1T * 4 SATA SSD, network bandwidth 8GB/s |
| Hadoop Yarn Cluster | 1 * ResourceManager + 40 * NodeManager, every machine 1T * 4 SATA SSD   |
| Uniffle Cluster     | 1 * Coordinator + 1 * Shuffle Server, every machine 1T * 4 SATA SSD     |

#### Configuration

__spark's conf__
```yaml
spark.executor.instances 400
spark.executor.cores 1
spark.executor.memory 2g
spark.shuffle.manager org.apache.spark.shuffle.RssShuffleManager
spark.rss.storage.type MEMORY_LOCALFILE
```
