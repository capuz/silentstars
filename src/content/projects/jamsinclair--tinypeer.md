---
repo: "jamsinclair/tinypeer"
name: "tinypeer"
description: "Tiny, modern WebRTC library compatible with PeerJS servers"
readmeQualityOk: true
url: "https://github.com/jamsinclair/tinypeer"
homepage: "https://tinypeer.netlify.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
topics: ["javascript", "matchmaking", "multiplayer", "p2p", "peerjs", "signalling", "webrtc"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2025-10-10T15:56:37Z"
lastCommitAt: "2026-12-29T11:28:16Z"
lastReleaseAt: "2026-12-29T11:21:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 77
maintainers: ["jamsinclair"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b63a232e1e479871686044e170fb98ddab4346f71968312a5c52b6c3eac91fd/jamsinclair/tinypeer"
---

# TinyPeer 🍐

A minimalistic, peer-to-peer WebRTC library for the browser. Works with PeerJS
servers.

A younger sibling to [PeerJS](https://github.com/peers/peerjs) focused on
simplicity, modern features, and a tiny bundle size.

Also see:

- [tinyroom 🏠](https://github.com/jamsinclair/tinyroom) - A tiny multiplayer
  room library built on TinyPeer. Perfect for real-time games and collaborative
  apps.
- [tinyflag 🏁](https://github.com/jamsinclair/tinyflag) - A tiny signalling
  server for tinypeer that is lightweight and easy to deploy

## Why TinyPeer?

- **Simple** - Functional design, minimal API surface
- **Modern** - TypeScript, ESM-only, Promise-based
- **Full-featured** - Messages of any size, plus audio and video calls
- **Resilient** - Reconnects to the server for you
- **Tiny** - Under 5 KB minified + gzipped
- **Zero dependencies**

Build multiplayer games, collaborative tools, video chat apps, and real-time
experiences without running your own backend.

> **Note**
>
> TinyPeer shares PeerJS's servers, but not its protocol. Both ends of a
> connection need to run TinyPeer.

## Installation

```sh
npm install tinypeer
```
