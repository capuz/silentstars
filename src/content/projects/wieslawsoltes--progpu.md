---
repo: "wieslawsoltes/ProGPU"
name: "ProGPU"
description: "Cross-platform GPU rendering, composition, vector, text, compute, and DirectX/LibreWPF/WinUI/Avalonia interop on WebGPU and Silk.NET."
readmeQualityOk: true
url: "https://github.com/wieslawsoltes/ProGPU"
homepage: "https://wieslawsoltes.github.io/ProGPU/"
language: "C#"
languages: ["C#", "C++"]
languagePcts: [44, 24]
topics: ["avalonia", "composition", "directx", "dotnet", "gpu", "rendering", "silk-net", "webgpu", "winui", "progpu"]
stars: 199
forks: 10
openIssues: 2
closedIssues: 100
watchers: 4
contributors: 4
recentReleases: 0
createdAt: "2026-05-23T21:17:37Z"
lastCommitAt: "2026-12-29T11:26:58Z"
lastReleaseAt: "2026-07-12T19:18:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 33
maintainers: ["wieslawsoltes", "lextm"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1ced2738006734d60a9603744d54145605b40200329bb610d80f0a5f62a7de1/wieslawsoltes/ProGPU"
---

# ProGPU Substrate Framework

Framework-specific projects are maintained in LibreWPF and LibreWinForms. Source
builds prepare their exact pinned revisions with
`python3 eng/progpu-prepare-framework-sources.py`; assembly and package identities
are unchanged. See [framework source ownership](https://github.com/wieslawsoltes/ProGPU/blob/HEAD/docs/framework-source-ownership.md).

ProGPU is a high-performance, GPU-first UI framework and composition substrate for .NET, built on top of Silk.NET and WebGPU (wgpu-native). It provides a lightweight, low-allocation alternative to traditional heavyweight UI frameworks by routing all vector graphics, text layout, and composition operations directly to the GPU using native WebGPU draw pipelines.

Native hosts can explicitly select a WebGPU backend before instance creation with
`PROGPU_WGPU_BACKEND=vulkan` (or `gl`, `metal`, `dx12`, `automatic`). See
[native backend selection](https://github.com/wieslawsoltes/ProGPU/blob/HEAD/docs/native-backend-selection.md) for the typed API,
`WGPU_BACKEND` alias, shared-device rules and qualification limits.
