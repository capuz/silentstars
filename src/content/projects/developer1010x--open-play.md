---
repo: "Developer1010x/open-play"
name: "open-play"
description: "Screen casting written in Rust. Casts a Linux screen to OpenPlay receivers over WebRTC; AirPlay and Miracast sending are work in progress."
readmeQualityOk: true
url: "https://github.com/Developer1010x/open-play"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["airplay", "gstreamer", "miracast", "networking", "protocols", "rust", "screen-mirroring", "webrtc", "cross-platform", "screen-casting"]
stars: 6
forks: 1
openIssues: 29
closedIssues: 25
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-03-13T15:44:57Z"
lastCommitAt: "2026-12-13T19:18:33Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 83
undervaluedScore: 59
maintainers: ["Developer1010x", "snadahalli", "nikhilshastry2003"]
openGraphImageUrl: "https://opengraph.githubassets.com/db77db97e8cd2e728ec81bede3f3d7902e78e1f578b5f11e7bcdf8f5fe1eee0b/Developer1010x/open-play"
---

# OpenPlay

**Show your screen on any screen. No cloud account, no proprietary app.**

[Quick start](#quick-start) · [How it works](#how-it-works) · [Status](#status-what-works-and-what-has-been-seen-working) · [Security](#security-model) · [Build](#building-from-source) · [Contribute](#contributing)

OpenPlay casts a screen from a computer to a TV, a smart board or another computer over your own network. It is written in Rust, uses GStreamer for video, and speaks three protocols: its own (WebRTC), **AirPlay** and **Miracast**.

> **Please read [Status](#status-what-works-and-what-has-been-seen-working) first.** All three protocols are connected to the programs, but none is finished, and **no OpenPlay cast between two separate machines has been reported yet**. The macOS and Windows capture paths are written but untested.
