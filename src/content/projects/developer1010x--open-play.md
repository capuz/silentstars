---
repo: "Developer1010x/open-play"
name: "open-play"
description: "Screen casting written in Rust. Casts a Linux screen to OpenPlay receivers over WebRTC; AirPlay and Miracast sending are work in progress."
readmeQualityOk: true
url: "https://github.com/Developer1010x/open-play"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["airplay", "gstreamer", "miracast", "networking", "protocols", "rust", "screen-mirroring", "webrtc", "cross-platform", "screen-casting"]
stars: 7
forks: 2
openIssues: 33
closedIssues: 40
watchers: 0
contributors: 8
recentReleases: 1
createdAt: "2026-03-13T15:44:57Z"
lastCommitAt: "2026-12-22T10:39:34Z"
lastReleaseAt: "2026-12-15T15:25:34Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 91
undervaluedScore: 65
maintainers: ["Developer1010x", "nikhilshastry2003", "BhavanaG-Hegde"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ff2a6a3567cd3160ba724fa460c38a0158f23de1897f06636db75356ad40867/Developer1010x/open-play"
---

# OpenPlay

**Show your screen on any screen. No cloud account, no proprietary app.**

[Quick start](#quick-start) · [How it works](#how-it-works) · [Status](#status-what-works-and-what-has-been-seen-working) · [Security](#security-model) · [Build](#building-from-source) · [Contribute](#contributing)

OpenPlay casts a screen from a computer to a TV, a smart board or another computer over your own network. It is written in Rust, uses GStreamer for video, and speaks three protocols: its own (WebRTC), **AirPlay** and **Miracast**.

> **Please read [Status](#status-what-works-and-what-has-been-seen-working) first.** All three protocols are connected to the programs, but none is finished, and **no OpenPlay cast between two separate machines has been reported yet**. The macOS and Windows capture paths are written but untested.
