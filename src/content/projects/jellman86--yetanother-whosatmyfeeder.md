---
repo: "Jellman86/YetAnother-WhosAtMyFeeder"
name: "YetAnother-WhosAtMyFeeder"
description: "Self-hosted AI bird and wildlife identification for Frigate NVR with local ONNX, OpenVINO, CUDA and TFLite models, BirdNET-Go audio, and Home Assistant."
readmeQualityOk: true
url: "https://github.com/Jellman86/YetAnother-WhosAtMyFeeder"
homepage: "https://yetanotherwhosatmyfeeder.pownet.uk"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [56, 28]
topics: ["birds", "bird-detection", "docker", "fastapi", "frigate-nvr", "home-automation", "machine-learning", "mqtt", "svelte", "tensorflow-lite"]
stars: 77
forks: 9
openIssues: 14
closedIssues: 247
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2025-12-22T17:55:52Z"
lastCommitAt: "2026-12-29T11:31:02Z"
lastReleaseAt: "2026-08-31T22:18:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 50
maintainers: ["Jellman86", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c0faa7f159fcb6bcad13a789829da217781afc896636017a6841dcd65649a37/Jellman86/YetAnother-WhosAtMyFeeder"
---

> **Important**
>
> **v2.26.5 is the last release of the split `wamf-backend` and `wamf-frontend` images.**
> From v2.27.0 YA-WAMF is published as a single container only, and the split images no longer update.
> If you still run the two-container layout, follow the
> [split-to-monolith migration](https://github.com/Jellman86/YetAnother-WhosAtMyFeeder/blob/HEAD/docs/setup/migrate-split-to-monolith.md).
> Reuse your existing mounts to carry over your settings and history.

YA-WAMF identifies birds and garden wildlife in [Frigate NVR](https://frigate.video/) events using
local ONNX, OpenVINO (Intel CPU/GPU/NPU), CUDA, and TensorFlow Lite models. It keeps photographs
and visit history, matches [BirdNET-Go](https://github.com/Jellman86/YetAnother-WhosAtMyFeeder/blob/HEAD/docs/integrations/birdnet-go.md) calls, integrates with
[Home Assistant](https://github.com/Jellman86/YetAnother-WhosAtMyFeeder/blob/HEAD/docs/integrations/home-assistant.md), and offers a read-only guest view you can
share.
