---
repo: "airframesio/xng"
name: "xng"
description: "Next-generation multi-mode decoder client (written w/ Rust)"
readmeQualityOk: true
url: "https://github.com/airframesio/xng"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["acars", "aero", "ais", "decoder", "feeding", "hfdl", "inmarsat", "iridium", "satcom", "vdl"]
stars: 34
forks: 1
openIssues: 2
closedIssues: 1
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2023-04-20T06:37:43Z"
lastCommitAt: "2026-12-01T09:02:26Z"
lastReleaseAt: "2026-06-11T20:37:40Z"
status: "thriving"
tags: []
healthScore: 86
undervaluedScore: 49
maintainers: ["kevinelliott", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/9beb8041031758e332f9ec39837050e12d69290d2799e520855f4b3c0c9fadfb/airframesio/xng"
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

On off-air benchmark captures xng **beats dumpvdl2 on VDL2 and
gr-iridium on Iridium**, and decodes **97–99 % of the strongest
oracles for Mode S, HFDL, and AIS** (readsb, dump1090-fa, dumphfdl,
AIS-catcher) while finding Mode S frames they miss — see the
[benchmarks](#benchmarks) below; every count-gated number is enforced
by a [CI regression gate](https://github.com/airframesio/xng/blob/HEAD/bench/) on each pull request.

Releases ship binaries for Linux (x86_64/arm64/armhf, tarball + .deb), macOS
Apple Silicon, and multi-arch Docker images.
