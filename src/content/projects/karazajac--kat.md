---
repo: "KaraZajac/KAT"
name: "KAT"
description: "Keyfob Analysis Toolkit"
readmeQualityOk: true
url: "https://github.com/KaraZajac/KAT"
homepage: "https://kat.karazajac.io/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["automotive-security", "flipper-zero", "hackrf", "keeloq", "keyfob", "rolling-code", "rtl-sdr", "rust", "sdr", "subghz"]
stars: 134
forks: 16
openIssues: 0
closedIssues: 5
watchers: 5
contributors: 5
recentReleases: 2
createdAt: "2026-02-14T23:59:12Z"
lastCommitAt: "2026-12-08T18:02:48Z"
lastReleaseAt: "2026-11-04T22:08:22Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 44
maintainers: ["KaraZajac", "0magicinside", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1b4b92bb30ac8fd29ad2ea3af319e5bf60fb6546a01e824bfbd72199837b637/KaraZajac/KAT"
fundingLinks: ["GITHUB:https://github.com/KaraZajac"]
---

# KAT — Keyfob Analysis Toolkit

KAT captures, decodes and retransmits car key fob and garage door, gate and barrier remote signals from a terminal. It works with a **HackRF One** (receive and transmit), an **RTL-SDR** dongle (receive only), a **Flipper Zero** on USB (receive and transmit through its console) and, receiving, any radio **SoapySDR** drives, several at once, each on its own frequency, and decodes IQ recordings and Flipper Zero `.sub` files with no radio attached. It is written in Rust, with a [ratatui](https://ratatui.rs) interface.
