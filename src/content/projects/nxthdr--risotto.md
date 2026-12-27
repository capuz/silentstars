---
repo: "nxthdr/risotto"
name: "risotto"
description: "High-performance BMP collector."
readmeQualityOk: true
url: "https://github.com/nxthdr/risotto"
language: "Rust"
languages: ["Rust"]
languagePcts: [62]
topics: ["bgp", "bmp", "collector"]
stars: 9
forks: 3
openIssues: 1
closedIssues: 24
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-10-27T10:06:23Z"
lastCommitAt: "2026-12-27T10:39:46Z"
lastReleaseAt: "2025-10-11T14:00:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 78
maintainers: ["renovate[bot]", "matthieugouel"]
openGraphImageUrl: "https://opengraph.githubassets.com/59364243128f2dfb1194aa23b2f6d5fd4c02668080768256d569657ca7f11fba/nxthdr/risotto"
fundingLinks: ["GITHUB:https://github.com/nxthdr"]
---

# Risotto

Risotto 😋 is a high-performance collector that processes BMP messages from routers and publishes updates to Kafka/Redpanda. This repository includes both the Risotto collector application and the Risotto library.

The collector application streams BGP updates to a Kafka topic, enabling downstream components to consume them. The library offers essential components for decoding BMP messages and generating BGP updates.

## Quick Start

The easiest way to use Risotto with Docker. This command will output the help message and exit:

```bash
docker run ghcr.io/nxthdr/risotto:main --help
```

To run Risotto with Docker with the default parameters, you can use the following command:

```bash
docker run \
  -p 4000:4000 \
  -p 8080:8080 \
  ghcr.io/nxthdr/risotto:main
```

By default, Risotto listens on port `4000` for BMP messages.
Additionally, a Prometheus HTTP endpoint is available at `http://localhost:8080/metrics` to monitor the collector's performance and statistics.
