---
repo: "yinnho/diting"
name: "diting"
description: "A standalone Rust + V8 browser engine in one binary — zero Chromium, zero Docker. #1 on W3C WebDriver BiDi (97.6%) & WebMainBench, 18.2 Speedometer 3.1, 7 MB cold, MCP / CDP / WebMCP / GPU."
readmeQualityOk: true
url: "https://github.com/yinnho/diting"
homepage: "https://diting.aginx.net/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["ai-agents", "headless-browser", "rust", "v8", "web-scraping", "agent-browser", "playwright", "webmcp", "browser-automation", "cdp"]
stars: 29
forks: 3
openIssues: 0
closedIssues: 54
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-25T06:26:30Z"
lastCommitAt: "2026-12-29T10:29:14Z"
lastReleaseAt: "2026-11-06T07:38:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 51
maintainers: ["dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1432896607/1a729a81-64ac-407b-be1e-625aab5094e5"
discussionCount: 11
---

# Diting

English | [中文](https://github.com/yinnho/diting/blob/HEAD/README.zh-CN.md)

**A standalone Rust + V8 browser engine in one binary — zero Chromium, zero Docker.**

---

## Why Engineers Switch to Diting

| Dimension | **Diting** | Headless Chrome | Lightpanda |
| --- | --- | --- | --- |
| **Deployment** | **1 Rust binary** (`~126 MiB`, zero Chromium, zero Docker) | `400+ MB` browser + OS libs / Docker | 1 Zig binary |
| **Memory (cold / 10 V8 tabs)** | **7.1 MB** / **56.2 MB** (`+3.74 MB`/tab, **-96%**) | `~820 MB` / `~1.8+ GB` | No multi-context |
| **W3C WebDriver BiDi** (`wdspec`) | **97.6%** (`5,539 / 5,674`) — **#1 globally** | `96.0%` (Chrome 159) · `95.6%` (Firefox 162) | — |
