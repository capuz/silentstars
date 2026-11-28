---
repo: "gtrabanco/pi-nan-provider"
name: "pi-nan-provider"
description: "Pi Plugin to add NaN.builders as provider with NaN mcps."
readmeQualityOk: true
url: "https://github.com/gtrabanco/pi-nan-provider"
homepage: "https://cloud.nan.builders/r/7GK06FX8"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["agent", "ai", "ai-agents", "pi", "pi-agent", "pi-package", "provider"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 33
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-09-04T18:21:40Z"
lastCommitAt: "2026-11-28T12:10:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 51
maintainers: ["gtrabanco", "SantiagoGaonaC"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cb719452d4acb3d7be8d5bad3a115a4adede32c2d2dd1126884625b8f19572e/gtrabanco/pi-nan-provider"
---

# @gtrabanco/𝜋-nan-provider

[NaN Builders](https://cloud.nan.builders/r/7GK06FX8) model provider + a native MCP server for [pi](https://github.com/earendil-works/pi). 

Registers the `nan` provider via `pi.registerProvider()` using NaN's OpenAI-compatible API (`https://api.nan.builders/v1`), and registers the community media MCP server via pi's native `pi.registerMcpServer()`.

> **Note**
>
> **Requirements:** pi **≥ 1.4.0** (peer range `^1.4.0`). The package is verified against **pi 1.7.0 / pi-ai 1.7.0**; the peer floor only rises on pi minor realigns.
