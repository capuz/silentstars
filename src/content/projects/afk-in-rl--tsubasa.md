---
repo: "AFK-in-RL/tsubasa"
name: "tsubasa"
description: "A UDP tunnel and VPN for bad network paths: rebuilds lost packets instead of waiting for them, uses several routes at once, and keeps packets out of sizes the path drops."
readmeQualityOk: true
url: "https://github.com/AFK-in-RL/tsubasa"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["forward-error-correction", "golang", "multipath", "networking", "packet-loss", "tunnel", "udp", "vpn"]
stars: 65
forks: 21
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-12-12T11:47:21Z"
lastCommitAt: "2026-12-16T14:42:38Z"
lastReleaseAt: "2026-12-16T12:54:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 28
maintainers: ["AFK-in-RL", "aborkun"]
openGraphImageUrl: "https://opengraph.githubassets.com/00fe95c5d7c24c7811be6f2f392bfce198a9d0308d469f5b5aec9867d90a0d45/AFK-in-RL/tsubasa"
---

**English** | [日本語](https://github.com/AFK-in-RL/tsubasa/blob/HEAD/README.ja.md)

# tsubasa

**A UDP tunnel for bad network paths.** tsubasa carries traffic between two
machines you run, across links that lose packets, reorder them, drop packets
of certain sizes, or block UDP altogether, and keeps it moving where an
ordinary tunnel stalls. It carries one application's UDP (a WireGuard peer, a
game, a QUIC service) or, as a VPN, all of a machine's IP traffic.

Looking for a VPN client for your computer rather than these building blocks?
**[yamabiko](https://github.com/AFK-in-RL/yamabiko)** is built on tsubasa and adds a network
adapter, split routing and a desktop panel.

## Why

On a long international path, losing 5 to 20 % of packets is common, and it
hurts more than the number suggests. TCP takes every loss as a sign of
congestion and slows down, so at a few percent loss a download crawls however
fast the line is. A UDP tunnel does not slow down, but what it loses stays
lost, and asking for it again costs a round trip that a call or a game does
not have.
