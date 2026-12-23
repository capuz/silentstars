---
repo: "zR-JB/graphite-meter"
name: "graphite-meter"
description: "Self-hosted network throughput, loaded latency, and WebTransport datagram-loss measurement with receiver-side accounting, selectable transports, and browser and terminal clients."
readmeQualityOk: true
url: "https://github.com/zR-JB/graphite-meter"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [47, 37]
topics: ["agpl", "bufferbloat", "docker", "homelab", "http3", "iperf-alternative", "latency", "network-measurement", "self-hosted", "speed-test"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 51
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-27T16:17:06Z"
lastCommitAt: "2026-12-23T10:45:08Z"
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

A speed test you host yourself. One container or one binary, for the browser and the terminal.

Graphite Meter measures the connection between your device and a machine you choose. Run the server on that machine,
open its page on another device and press **Start test**.

- **At home:** run it on a home server or Raspberry Pi to test Wi-Fi, cables, switches and VPNs.
- **On a rented server:** run it on a VPS to test your internet connection to that location.
- **Between machines:** use the terminal client where there is no browser.

It measures download, upload and latency, and how much latency rises while the connection is busy. That rise is what
makes calls and games stutter during a big download. The server is one small program without a database, and it
keeps no results.

## Quick start

You need [Docker](https://docs.docker.com/get-started/get-docker/) on the machine that will be the server.

1. Start the server.

   ```sh
   docker run -d --name graphite-meter --restart unless-stopped -p 7246:7246 ghcr.io/zr-jb/graphite-meter:latest
   ```
