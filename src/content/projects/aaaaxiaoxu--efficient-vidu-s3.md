---
repo: "aaaaxiaoxu/Efficient-Vidu-S3"
name: "Efficient-Vidu-S3"
description: "Vidu S3 Avatar Mini · Real-Time Rust Runtime on GB10 and RTX 5090"
readmeQualityOk: true
url: "https://github.com/aaaaxiaoxu/Efficient-Vidu-S3"
homepage: "https://aaaaxiaoxu.github.io/Efficient-Vidu-S3/"
language: "Python"
languages: ["Python"]
languagePcts: [57]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-13T06:32:25Z"
lastCommitAt: "2026-12-14T09:50:44Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 47
maintainers: ["aaaaxiaoxu", "WillWu111"]
openGraphImageUrl: "https://opengraph.githubassets.com/c95ba606e8b94db4b2783c11297feb8bf7685a58e47c368ef96594d2d420914e/aaaaxiaoxu/Efficient-Vidu-S3"
---

https://github.com/user-attachments/assets/916977dd-248f-41a1-a41b-b43dcdcda95e

*Five dialogues: official Vidu S3 Refiner on the left, Real-ESRGAN General ×4 on the right. The FPS labels come from earlier generation benchmarks, not the playback rate. [Compare all 13 scenes](https://aaaaxiaoxu.github.io/Efficient-Vidu-S3/).*

## Start here

| Goal | Hardware | Entry point |
| :--- | :--- | :--- |
| Talk to an avatar from a phone or laptop | RTX 5090 server | [Studio quick start](#studio-quick-start) · Qwen Omni via DashScope |
| Make an MP4 from a portrait and speech | RTX 5090 | [Build](#build-rtx-5090) → [Run](#run-rtx-5090) · optional TinySR4x |
| Make an MP4 from a portrait and speech | GB10 | [GB10 launcher](#gb10-generation-and-super-resolution) · fused TinySR4x |
| Upscale an existing MP4 | CUDA GPU | [Standalone upscaler](#upscale-a-video-from-an-existing-vidu-pipeline) · TinySR4x only |
| Test a single push-to-talk turn | RTX 5090 | [Browser benchmark](#browser-voice-interaction) · fixed reply or speech services |

[Model weights](#model-weights) · [Benchmarks](#real-time-benchmarks) · [Contributions](#contributions) · [Source layout](#source-layout)
