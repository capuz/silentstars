---
repo: "augo23/APGO"
name: "APGO"
description: "APGO - (Another Pretty Good Overlay)"
readmeQualityOk: true
url: "https://github.com/augo23/APGO"
homepage: "https://apgoverlay.com"
language: "Go"
languages: ["Go"]
languagePcts: [83]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-07T15:13:14Z"
lastCommitAt: "2026-12-28T13:32:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 24
maintainers: ["augo23"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1292493800/d9a9ccf8-ba5b-4579-94e8-0d3b732427b4"
---

# APGO (Another Pretty Good Overlay)

**Website: [https://www.apgoverlay.com](https://www.apgoverlay.com)**
**i2p Website: [http://apgoverlay.i2p](http://apgoverlay.i2p)**

**APGO is a quantum-resistant zero-trust network overlay.** It is self-organizing, peer-to-peer and end-to-end encrypted, and written in Go. Knowing the network key is not enough to get in: on a new network each device needs a certificate signed by your admin key before any other device accepts its traffic ([zero trust](https://github.com/augo23/APGO/blob/HEAD/docs/zero-trust.md)). Nodes discover each other through public BitTorrent trackers (and LAN broadcast), punch through NAT with STUN-assisted UDP hole punching, and establish end-to-end encrypted tunnels using the Noise XX protocol. Each node exposes a Linux TUN interface (ovl0), so any IP traffic—SSH, HTTP, ping, anything—flows over the overlay as if the machines shared a private LAN.
