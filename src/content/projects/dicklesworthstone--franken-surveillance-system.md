---
repo: "Dicklesworthstone/franken_surveillance_system"
name: "franken_surveillance_system"
description: "Local-first Rust sensor system for owner-authorized cameras and capture drones, with evidence tracking built into the data model."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/franken_surveillance_system"
homepage: "https://franken-surveillance.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["computer-vision", "local-first", "multimodal", "rust", "security", "sensor-fusion", "surveillance", "drone-capture", "evidence-native"]
stars: 101
forks: 10
openIssues: 5
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-31T20:07:34Z"
lastCommitAt: "2026-12-27T15:25:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 27
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://opengraph.githubassets.com/2651038ee2152359756a8d212879b0a6401f89f0c3df8bdd4e2bc5329769900a/Dicklesworthstone/franken_surveillance_system"
---

# Franken Surveillance System (`fss`)

**A pure-Rust, evidence-native, local-first sensor fabric for owner-authorized cameras and manually piloted capture drones.**

*Cheap consumer hardware. One version universe. Certified graph intelligence. Pure-Rust media and models. Crash-safe evidence. No ambient authority.*

> **Important**
>
> FSS is an **unqualified reference implementation**. It can import recorded media with custody,
> capture RTSP (interleaved TCP) and HTTP MJPEG streams into local archives, decode baseline
> JPEG/MJPEG, progressive H.264 Baseline/Main/High 4:2:0 and H.265 Main/Main10 4:2:0, and
> retain event candidates in a local ledger. Use `fss-event watch` for model-free review or
> `fss-infer package-detect` with the pinned YOLOX-Nano detector. For a recording, you can
> [review selected crops with SqueezeNet 1.1](https://github.com/Dicklesworthstone/franken_surveillance_system/blob/HEAD/models/squeezenet11-verifier/README.md#review-a-recorded-import).
> Both models see the same camera. The review abstains and cannot corroborate an event.
> The CLI and local stdio MCP server expose 14 registered `fss/1` operations.
