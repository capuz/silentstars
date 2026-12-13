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
stars: 141
forks: 17
openIssues: 2
closedIssues: 5
watchers: 5
contributors: 5
recentReleases: 2
createdAt: "2026-02-14T23:59:12Z"
lastCommitAt: "2026-12-13T19:20:31Z"
lastReleaseAt: "2026-11-04T22:08:22Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 94
undervaluedScore: 41
maintainers: ["KaraZajac", "0magicinside", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/e083aee12906d0d2d8a2599031cfdb456b3f1987c7068196ad7e2cd2257f05eb/KaraZajac/KAT"
fundingLinks: ["GITHUB:https://github.com/KaraZajac"]
---

# KAT — Keyfob Analysis Toolkit

KAT captures, decodes and retransmits car key fob and garage door, gate and barrier remote signals from a terminal. It works with a **HackRF One** (receive and transmit), an **RTL-SDR** dongle (receive only), a **Flipper Zero** on USB (receive and transmit through its console) and, receiving, any radio **SoapySDR** drives, several at once, each on its own frequency, and decodes IQ recordings and Flipper Zero `.sub` files with no radio attached. It is written in Rust, with a [ratatui](https://ratatui.rs) interface.
