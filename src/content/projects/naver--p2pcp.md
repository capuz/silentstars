---
repo: "naver/p2pcp"
name: "p2pcp"
description: "An application that provides fast file system replication with peer-to-peer transfer."
readmeQualityOk: true
url: "https://github.com/naver/p2pcp"
homepage: "https://naver.github.io/p2pcp/"
language: "Go"
languages: ["Go"]
languagePcts: [92]
stars: 24
forks: 2
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 6
recentReleases: 1
createdAt: "2023-01-20T03:04:48Z"
lastCommitAt: "2026-12-15T10:03:01Z"
lastReleaseAt: "2026-12-04T04:33:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 36
maintainers: ["kimjh0"]
openGraphImageUrl: "https://opengraph.githubassets.com/e59c5e38001e12e2d94a0ae98f37e85fbc391ee7dd8596ba4e3f5ab0bb4c2fe8/naver/p2pcp"
---

# p2pcp

High-performance P2P file replication and distribution tool. Distribute a single data source to many nodes concurrently, efficiently, and reliably.

## Features
- **Large-scale parallel transfer**: Reduce single storage bottlenecks via peer-to-peer distribution; throughput scales with more nodes.
- **Multiple discovery methods**: HTTP URL (CSV), DNS SRV/A, and external registry (heartbeat-based).
- **Reliability and observability**: Integrity verification (hash), idle/wait timeouts, and transfer statistics.
- **Flexible paths**: Local filesystem with optional zstd compression for bandwidth optimization.
- **Operations-friendly**: Simple CLI, rich logs/stats for diagnostics, Kubernetes-friendly.

## Quick start
- Seed (file server)
```bash
p2pcp -src /data/files
```

- P2P download
```bash
p2pcp -dst /data/dst -peer-list seeder:10090,peer1:10090,peer2:10090
```

- Local copy + P2P (reduce shared storage contention)
```bash
p2pcp -src /mnt/nfs/src -dst /data/cache -peer-list peer1:10090,peer2:10090
```
