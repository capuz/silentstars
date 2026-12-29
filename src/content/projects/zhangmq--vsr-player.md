---
repo: "zhangmq/vsr-player"
name: "vsr-player"
description: "Linux video player with real-time NVIDIA VFX super-resolution, frame interpolation and HDR10 — libmpv + Qt 6/QML on Vulkan, plus 3D output for XR glasses."
readmeQualityOk: true
url: "https://github.com/zhangmq/vsr-player"
homepage: "https://zhangmq.github.io/vsr-player/"
language: "C"
languages: ["C", "C++"]
languagePcts: [45, 33]
topics: ["3d", "frame-interpolation", "hdr10", "nvidia-vfx", "super-resolution", "upscaling", "vfx", "video-player", "vsr", "xr"]
stars: 26
forks: 6
openIssues: 3
closedIssues: 7
watchers: 2
contributors: 2
recentReleases: 5
createdAt: "2026-06-19T14:28:51Z"
lastCommitAt: "2026-12-29T17:48:03Z"
lastReleaseAt: "2026-10-20T05:02:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 51
maintainers: ["zhangmq"]
openGraphImageUrl: "https://opengraph.githubassets.com/116f9d279dc7d7efcbb70882259a752f93b8e993779dac63e38ca1a7bb380ebb/zhangmq/vsr-player"
---

# VSR Player

Real-time AI video processing player for Linux, built directly on the **NVIDIA Video
Effects SDK**: neural super-resolution + denoising, frame interpolation, and a 10-bit HDR
pipeline with HDR10 output and SDR→HDR10 upconversion. Built on **libmpv** (demux, decode,
A/V sync, VO all handled by mpv) with a Qt 6 / QML frontend on a Vulkan device shared with
mpv.

> NVIDIA's driver-level RTX Video Super Resolution has no Linux interface. The Video Effects
> SDK exposes the same models with a Linux runtime, so this project calls its C API directly
> from a player. That is a workaround, not the ideal place for this kind of processing — it
> exists because there is no driver-level path on Linux.
