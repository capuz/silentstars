---
repo: "saltysalrua/Novelai-harness"
name: "Novelai-harness"
description: "A third-party cross-platform NovelAI client and AI chat workbench built with Flutter, supporting V5/V4.5/V3 image generation, inpainting, precise reference, multi-character positioning, an offline Danbooru tag database, and tool calling."
originalDescription: "基于 Flutter 的 NovelAI 第三方跨平台客户端与 AI 对话工作台，支持 V5/V4.5/V3 生图、局部重绘、精准参考、多角色定位、Danbooru 离线词库与工具调用。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/saltysalrua/Novelai-harness"
language: "Dart"
languages: ["Dart"]
languagePcts: [98]
topics: ["ai-agent", "comfyui", "danbooru", "dart", "flutter", "novelai"]
stars: 25
forks: 6
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-08-30T13:53:52Z"
lastCommitAt: "2026-12-27T07:49:44Z"
lastReleaseAt: "2026-12-22T11:47:40Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 48
maintainers: ["google-labs-stitch[bot]", "saltysalrua"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d3055512c7994af4082d6ff4bfbee8f590d79bcea2a456cc2205fda7e1ee529/saltysalrua/Novelai-harness"
---

# NovelAI Harness

A third-party cross-platform NovelAI client and AI chat workbench built with Flutter, supporting Windows, macOS, Linux, and Android.

## Interface Preview

*Full workbench: parameter settings, canvas and history, AI chat*

*Focused image viewing and chat mode with the sidebar collapsed*

## Key Features

### Image Generation and Parameters
- **NovelAI protocol adaptation**: Supports NovelAI Diffusion V5 / V4.5 / V4 / V3 and Furry series models, providing a 2D resolution canvas, sampler and scheduler configuration, single-concurrency queuing, and 429 retry.
- **Quota and billing hints**: Built-in Anlas consumption calculation, Opus free-tier hints, and V5 energy status display.
- **Reference and inpainting**: Supports precise reference (Character / Style / Outfit), Vibe Transfer, multi-character prompts with position placement, inpainting, focused inpainting, and a free-annotation canvas.
- **ComfyUI mode**: Can connect to a local ComfyUI through PromptToolkit AI Bridge to send parameters and generate images.
