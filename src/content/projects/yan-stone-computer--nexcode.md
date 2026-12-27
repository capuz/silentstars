---
repo: "yan-stone-computer/Nexcode"
name: "Nexcode"
description: "NexCode local-first agent workbench, multimodal skill, computer control, document reading, memory, context and tool approvals."
originalDescription: "NexCode local-first agent workbench, multimodal skill, computer control, document reading, memory, context and tool approvals."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yan-stone-computer/Nexcode"
homepage: "https://yan-stone-computer.github.io/nexcorework-site/"
language: "Python"
languages: ["Python"]
languagePcts: [59]
topics: ["agent-skill", "image-generation", "multimodal", "video-generation", "visual-agents", "comfyui", "local-first", "ocr", "visual-evidence", "nexcorevision"]
stars: 17
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-09T12:51:50Z"
lastCommitAt: "2026-12-27T10:38:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 67
undervaluedScore: 16
maintainers: ["yan-stone-computer"]
openGraphImageUrl: "https://opengraph.githubassets.com/153fdd2dd0505228accc807ab62aebab7cd8f5c11970ec66ab689213a6e2355f/yan-stone-computer/Nexcode"
---

# NexCode

NexCode is a local-first agent workbench. It brings together model routing, files and knowledge bases, long-term memory, workflows, desktop control, and step-by-step approvals.

[Official website](https://yan-stone-computer.github.io/nexcorework-site/) · [Windows 3.0.0 download](https://github.com/yan-stone-computer/nexcorework-site/releases/tag/v3.0.0) · [Original multimodal skill documentation](https://github.com/yan-stone-computer/Nexcode/blob/HEAD/MULTIMODAL.md) · [License](https://github.com/yan-stone-computer/Nexcode/blob/HEAD/LICENSE)

## Running from source

Use Node.js 22.13 or later. On Windows, use PowerShell 7.

```text
cd app
npm ci
npm run web
```

The desktop shell entry point is `npm run desktop`. On first use, you can connect a local model in settings, or configure your own API key for supported remote models. Use `npm run check` for frontend builds, type checking, and integration tests.
