---
repo: "airframesio/xng"
name: "xng"
description: "Next-generation multi-mode decoder client (written w/ Rust)"
readmeQualityOk: true
url: "https://github.com/airframesio/xng"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["acars", "aero", "ais", "decoder", "feeding", "hfdl", "inmarsat", "iridium", "satcom", "vdl"]
stars: 37
forks: 2
openIssues: 5
closedIssues: 1
watchers: 2
contributors: 8
recentReleases: 0
createdAt: "2023-04-20T06:37:43Z"
lastCommitAt: "2026-12-12T18:53:03Z"
lastReleaseAt: "2026-06-11T20:37:40Z"
status: "thriving"
tags: []
healthScore: 83
undervaluedScore: 47
maintainers: ["kevinelliott", "claude", "taclane"]
openGraphImageUrl: "https://opengraph.githubassets.com/ffd28150065f25f4c9938dc36a12df814cee95a147b67da55525342f12abad3f/airframesio/xng"
---

# xng

**One native SDR decoder for the whole aviation + maritime radio stack.**

xng decodes **ACARS, VDL Mode 2, HFDL, Inmarsat Aero, Inmarsat STD-C/EGC,
Iridium, AIS, and Mode S/ADS-B** in a single Rust binary — replacing
acarsdec, vdlm2dec, dumpvdl2, dumphfdl, JAERO, Scytale-C, gr-iridium,
iridium-toolkit, AIS-catcher, and dump1090 with consistent, tested decode
cores that share one capture, one message model, one application layer,
and one set of outputs (including first-class
[airframes.io](https://airframes.io) feeding).

On off-air benchmark captures xng **decodes more than dumpvdl2 on VDL2,
gr-iridium on Iridium, dumphfdl on HFDL and readsb and dump1090-fa on
Mode S**, and **matches AIS-catcher's model 2 on AIS in about 60 % of
its CPU** — see the
[benchmarks](#benchmarks) below; every count-gated number is enforced
by a [CI regression gate](https://github.com/airframesio/xng/blob/HEAD/bench/) on each pull request.

Releases ship binaries for Linux (x86_64/arm64/armhf, tarball + .deb), macOS
Apple Silicon, and multi-arch Docker images.
