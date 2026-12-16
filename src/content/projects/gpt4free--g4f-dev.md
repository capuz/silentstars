---
repo: "gpt4free/g4f.dev"
name: "g4f.dev"
description: "g4f.dev – free and convenient AI endpoints you can use directly in your apps, scripts, and even right in your browser. chatgpt, deepseek, grok or gemini https://discord.gg/qXA4Wf4Fsm"
readmeQualityOk: true
url: "https://github.com/gpt4free/g4f.dev"
homepage: "http://g4f.dev/"
language: "HTML"
languages: ["HTML", "JavaScript"]
languagePcts: [60, 38]
stars: 196
forks: 64
openIssues: 15
closedIssues: 95
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2025-04-18T21:47:09Z"
lastCommitAt: "2026-12-16T01:06:35Z"
status: "thriving"
tags: ["funded"]
healthScore: 96
undervaluedScore: 45
maintainers: ["hlohaus", "overwrite249-art", "g4f-copilot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/968860519/75d4ea52-ae99-45cd-99f7-87e804e3357e"
fundingLinks: ["GITHUB:https://github.com/hlohaus"]
---

# g4f.dev

The website for [GPT4Free](https://github.com/xtekky/gpt4free): the landing page, the web chat, the documentation, the tool pages and the Cloudflare Workers behind `g4f.space`.

The site is static and has no build step. GitHub Pages serves the repository as is; the deploy workflow only refreshes the upstream documentation and generates the locale copies.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Landing page |
| `chat/` | Web chat (`chat/index.html`) and the screen-reader version (`chat/sr.html`) |
| `docs/` | Documentation. `docs/template.html` is the page template |
| `apps/` | Single-file demo apps |
