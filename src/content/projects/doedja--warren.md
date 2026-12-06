---
repo: "doedja/warren"
name: "warren"
description: "Self-hosted residential proxy pool from your own devices. One small binary: your devices dial out, you get one proxy endpoint."
readmeQualityOk: true
url: "https://github.com/doedja/warren"
homepage: "https://doedja.github.io/warren/"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [72, 25]
topics: ["cli", "networking", "proxy", "proxy-pool", "residential-proxy", "reverse-tunnel", "rust", "self-hosted", "socks5"]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-05-31T15:33:09Z"
lastCommitAt: "2026-12-06T00:30:49Z"
lastReleaseAt: "2026-06-01T23:49:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 50
maintainers: ["claude", "doedja", "VasiliyLu"]
openGraphImageUrl: "https://opengraph.githubassets.com/08c080540b407115536307c239dc2b951ee17b3ff5650ccf6b6d84d4b0171785/doedja/warren"
---

# warren

**Turn devices you already own into your own private residential proxy pool.**

Run a tiny agent on any device you control: a home PC, a cheap Raspberry Pi or
TV box, a spare phone, a VPS at a friend's place. Each one dials out to your hub
and waits. You point your app, scraper, or browser at a single address, and
warren sends each request out through one of your devices, so the site sees that
device's ordinary home IP, not yours and not a flagged datacenter range.

The devices need nothing opened: no port-forwarding, no static IP, no fixed
hostname. They only ever dial *out*, so home routers, CGNAT, and phones all
work. It is yours end to end: no third-party proxy service, no bandwidth
marketplace, nobody else's traffic on your IPs. One small binary is both the hub
and the node.

> A warren is a network of connected burrows. Each device digs one burrow out to
> the hub; the hub is the warren your apps enter through.

## Quick start

**Install and start the hub** with one line. No secrets required: it generates
everything and shows you what to do next.

```bash
curl -fsSL https://raw.githubusercontent.com/doedja/warren/main/install.sh | sh -s -- hub
```
