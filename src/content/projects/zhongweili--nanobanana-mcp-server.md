---
repo: "zhongweili/nanobanana-mcp-server"
name: "nanobanana-mcp-server"
description: "AI image generation MCP server powered by Google Gemini, with smart model selection and 4K output"
readmeQualityOk: true
url: "https://github.com/zhongweili/nanobanana-mcp-server"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 417
forks: 115
openIssues: 0
closedIssues: 11
watchers: 5
contributors: 11
recentReleases: 2
createdAt: "2025-08-31T03:56:30Z"
lastCommitAt: "2026-12-12T21:09:06Z"
lastReleaseAt: "2026-11-20T16:24:46Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 41
maintainers: ["zhongweili", "borrecw"]
openGraphImageUrl: "https://opengraph.githubassets.com/ffc1a561aaf9b5b86a66d89f56cd9a0b2d309b2822894bfc715db2c87e88ae12/zhongweili/nanobanana-mcp-server"
---

# Nano Banana MCP Server 🍌

An **MCP (Model Context Protocol)** server that lets agents generate and edit images with Google's **Gemini** image models: Nano Banana 2 (Gemini 3.1 Flash Image, the default), **Nano Banana 3**, Nano Banana Pro (Gemini 3 Pro Image) and Nano Banana (Gemini 2.5 Flash Image).

> **Note**
>
> **New in 0.7.0: the full Nano Banana 3 feature set.** Transparent backgrounds, exact pixel sizes, up to 14 input images, edits inside a mask, upscaling to 8K, layered SVGs with editable text, splitting a picture into layers, and Google Image Search. See [Nano Banana 3](#nano-banana-3). Everything new is optional, and the default tier stays `nb2`.

> **Important**
>
> **Coming from 0.4 or 0.5?** 0.6 replaced the tools: scripts, prompts or Skills that hard-code the 0.4 parameter names need [the migration guide](https://github.com/zhongweili/nanobanana-mcp-server/blob/HEAD/docs/MIGRATION-0.6.md). Agents that read `tools/list` adapt by themselves. To keep the old tools for now, set `NANOBANANA_COMPAT=0.4` (removed in 1.0) or pin `uvx nanobanana-mcp-server@0.4.7`.

mcp-name: io.github.zhongweili/nanobanana-mcp-server
