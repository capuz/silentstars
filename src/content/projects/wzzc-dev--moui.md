---
repo: "wzzc-dev/MoUI"
name: "MoUI"
description: "MoUI — a multi-platform declarative GUI framework and AI-agent workstation for MoonBit. Multi-platform MoonBit declarative GUI framework: explicit runtime pipeline + pluggable renderers."
originalDescription: "MoUI — a multi-platform declarative GUI framework and AI-agent workstation for MoonBit. 多平台 MoonBit 声明式 GUI 框架：显式运行时管线 + 可插拔渲染器。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wzzc-dev/MoUI"
homepage: "https://wzzc-dev.github.io/MoUI/"
language: "MoonBit"
languages: ["MoonBit"]
languagePcts: [76]
topics: ["android", "gui", "harmonyos", "linux", "macos", "moonbit", "windows"]
stars: 45
forks: 1
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-05-21T10:33:18Z"
lastCommitAt: "2026-12-23T10:45:05Z"
lastReleaseAt: "2026-11-19T02:28:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 49
maintainers: ["wzzc-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/dbf9da27da476c2fe1b6f4c5fc7d73d90bfb00783c5c92fdd8eaa01e49db563d/wzzc-dev/MoUI"
---

---

MoUI is a multi-platform MoonBit GUI framework for declarative UI apps with shared
platform-neutral application logic. Native host cores own windows, events,
services, and lifecycle, then receive concrete renderers through platform
renderer provider packages.

In the current 0.11.x release, native Skia is the supported mainline/default
with the platform GPU route (`skia-hybrid` on Metal/D3D12 where available, with
explicit raster fallback), alongside the Web `wasm-gc + window/web + browser
WebGPU host imports` path. Sun is an external opt-in in
[`moui-mbt/moui_sun`](https://github.com/moui-mbt/moui_sun); native WGPU is an
external diagnostic in [`moui-mbt/moui_wgpu`](https://github.com/moui-mbt/moui_wgpu)
and not a current product route. This repository builds and ships neither
implementation. ADR 0084 does not schedule Skia retirement: independent
renderer providers compose explicitly, and a future WGPU provider remains only
a possibility, not a supported claim.
