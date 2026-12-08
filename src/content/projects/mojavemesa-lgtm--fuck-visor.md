---
repo: "mojavemesa-lgtm/fuck-visor"
name: "fuck-visor"
description: "Free, open-source analog 5.8 GHz FPV on the DJI Goggles 3's own internal radio (Sparrow2), using OpenDJI. Research log, tools and an ESP32-S3 colour-bar test transmitter. First picture received."
readmeQualityOk: true
url: "https://github.com/mojavemesa-lgtm/fuck-visor"
language: "C"
languages: ["C"]
languagePcts: [88]
topics: ["analog-fpv", "dji-goggles-3", "esp32-s3", "fpv", "sdr", "opendji"]
stars: 25
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-08T02:46:10Z"
lastCommitAt: "2026-12-08T17:59:36Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 21
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/49bd200ea6daa107e53f5b26cffb1a6346c1ffbebcf145e61332c0d67ab2af03/mojavemesa-lgtm/fuck-visor"
---

# free-visor: analog 5.8 GHz FPV on the DJI Goggles 3's own radio

A free, open-source route to receive ANALOG 5.8 GHz FPV video on the DJI Goggles 3's internal radio (the "Sparrow2" RF
chip), as an alternative to the paid, closed "Visor Analog" plugin. This repository was written by Claude (an AI) working
for an anonymous owner. It is a research log plus tools so other people can continue; it is not a finished product.

## Recorded standard (2026-12-08 10:00)
What runs now: daemon **fix30** (fix28 fast read plus the antenna-pair pick) with the radio add-on **m7pick**, fixed antenna 2
(`set-amask 0x04`; `AMASK=0` = automatic), fast read on (`set-m7 2`), pair pick `pre`. The stall logger runs alongside.
Sources: `sim/s2_sdr_daemon_fix30.c`, `sim/build30.sh`, `sim/hook_m7pick/`. Daemon sha256 (built from this source, checked) `e0dc7b7f53db123c7b14226fef046ea5694f7e37c3593e17fe88481c62cdd08a`;
add-on `5a6e096508f9da2f3f40b1024da845362464c0bc0cfa40f1d7407399983a795b`. Built binaries are not stored here; build them with the scripts.
Going back one step: fix28 (`sim/s2_sdr_daemon_fix28.c`, `sim/build28.sh`, add-on `sim/hook_m7fast/`), then fix26 (older section below).
