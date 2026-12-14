---
repo: "zR-JB/graphite-meter"
name: "graphite-meter"
description: "Self-hosted network throughput, loaded latency, and WebTransport datagram-loss measurement with receiver-side accounting, selectable transports, and browser and terminal clients."
readmeQualityOk: true
url: "https://github.com/zR-JB/graphite-meter"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [45, 40]
topics: ["agpl", "bufferbloat", "docker", "homelab", "http3", "iperf-alternative", "latency", "network-measurement", "self-hosted", "speed-test"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 51
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-27T16:17:06Z"
lastCommitAt: "2026-12-14T09:39:16Z"
lastReleaseAt: "2026-07-23T17:24:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 54
maintainers: ["zR-JB", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c736007c9e10198a627e8f6936f02ad44f3e5738b136d5fd2c85a0f21057ecb2/zR-JB/graphite-meter"
discussionCount: 0
---

# Graphite Meter

A self-hosted speed and latency test, in one container or one binary, for the browser and the terminal.

Measure one to four servers on a shared schedule. The client counts downloads and the server counts uploads
as bytes arrive. Compare idle and loaded latency to see how much a busy link adds. Missing results show a dash.

The server embeds the browser app and stores no results. It supports HTTP/1.1, HTTP/2, HTTP/3 and WebTransport
for transfers, and WebSocket or WebTransport for latency.

## Quick start

```sh
docker run -d --name graphite-meter --restart unless-stopped -p 7246:7246 ghcr.io/zr-jb/graphite-meter:latest
```

Open `http://SERVER_IP:7246` on a trusted network. This starts HTTP/1.1 with sign-in off. For public access,
[configure authentication](https://github.com/zR-JB/graphite-meter/blob/HEAD/docs/DEPLOYMENT.md#authentication). Use [native TLS](https://github.com/zR-JB/graphite-meter/blob/HEAD/docs/DEPLOYMENT.md#native-listeners)
to measure HTTP/2, HTTP/3 or WebTransport directly. A [reverse proxy](https://github.com/zR-JB/graphite-meter/blob/HEAD/docs/DEPLOYMENT.md#reverse-proxies)
adds a second hop and can buffer uploads.
