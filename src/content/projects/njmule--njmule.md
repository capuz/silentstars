---
repo: "njMule/njMule"
name: "njMule"
description: "Modern eMule-compatible eD2K/Kad client: native apps for Windows, macOS and Linux, headless engine, web UI and Docker image"
readmeQualityOk: true
url: "https://github.com/njMule/njMule"
homepage: "https://njmule.github.io/njMule/"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
topics: ["cross-platform", "docker", "ed2k", "edonkey", "emule", "file-sharing", "kademlia", "p2p", "peer-to-peer", "self-hosted"]
stars: 20
forks: 1
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-12T17:41:39Z"
lastCommitAt: "2026-12-08T13:43:06Z"
lastReleaseAt: "2026-11-24T09:42:28Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 86
undervaluedScore: 46
maintainers: ["salvatore-coppola", "dependabot[bot]", "M0Rf30"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1415936889/0e1a9fca-f6e9-4feb-b6a7-b1f359f98fd4"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/scoppolap"]
discussionCount: 0
---

file-sharing networks, compatible with eMule.

## Overview

njMule speaks eD2K and Kad 2, so it works with the existing eMule network: its servers, its Kad
nodes and its clients. One engine runs it all:

- 🖥️ **A desktop app** for Windows, macOS and Linux, in 36 languages, with light, dark and high
  contrast themes;
- 🌍 **the same interface on the web**, behind a password, with a read-only guest;
- ⚙️ **a headless engine** with a command line, a JSON remote-control API and its event stream,
  for servers, NAS, Docker and scripts;
- 📥 **the import of an eMule profile**, only ever read: servers, contacts, known and shared files,
  preferences, and on request the identity with its credits and the unfinished downloads.

It ships as native Rust executables: **no runtime to install**. Networking includes protocol
obfuscation, IPv6, connections between firewalled clients over uTP or QUIC, UPnP, NAT-PMP and PCP,
SOCKS and HTTP proxies, binding to a VPN interface and IP filters. The
[feature tour](https://njmule.github.io/njMule/docs/features) has the complete list.
