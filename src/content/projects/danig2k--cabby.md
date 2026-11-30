---
repo: "DaniG2k/cabby"
name: "cabby"
description: "Real-time server for Rails and beyond, in Rust"
readmeQualityOk: true
url: "https://github.com/DaniG2k/cabby"
homepage: "https://cabbyhq.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["actioncable", "pusher", "rails", "realtime", "rust", "websocket"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-23T15:02:13Z"
lastCommitAt: "2026-11-30T18:58:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["DaniG2k"]
openGraphImageUrl: "https://opengraph.githubassets.com/882405db718dd92c441e13f4c7559880c18167a844cd6d481c624e6a345cb78f/DaniG2k/cabby"
---

# Cabby

Cabby is a real-time server for Rails apps (and other backends) that holds your WebSocket
connections so your app doesn't have to. It is an [AnyCable](https://github.com/anycable/anycable)-compatible
server written in Rust: the same client protocols, the same RPC contract with your app, the same
flags and `anycable.toml`. Swap the binary, keep your channels. It also speaks the Pusher protocol
(pusher-js, Laravel Echo).

**[Website](https://cabbyhq.com)** · **[Documentation](https://docs.cabbyhq.com/install)** · [Releases](https://github.com/DaniG2k/cabby-releases/releases) · [Changelog](https://github.com/DaniG2k/cabby/blob/HEAD/CHANGELOG.md)

## Benchmarks

Medians of 5 runs on one machine, the same settings and workloads for every server.

**At least 4× the load on one core,** with p99 kept under 50 ms, at untuned settings.

**About a third of AnyCable's memory,** and it stays low with large messages.

**Lower latency from 50k to 150k messages/s.**
