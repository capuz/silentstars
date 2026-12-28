---
repo: "xywhsoft/mdo"
name: "mdo"
description: "A lightweight (<4 MB) yet fully featured cross-platform AI agent program that includes project management, conversation management, online search, memory, device interconnectivity, and web proxy capabilities. It supports Windows, Linux, Android, and other platforms."
readmeQualityOk: true
url: "https://github.com/xywhsoft/mdo"
language: "C"
languages: ["C", "Python", "JavaScript"]
languagePcts: [34, 30, 25]
stars: 54
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-06T17:51:28Z"
lastCommitAt: "2026-12-28T07:56:29Z"
lastReleaseAt: "2026-10-31T16:12:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 32
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/f795f78a820527c87a8ce8a5123776ea7eb7d912210b12aba6704deda7f8e6b6/xywhsoft/mdo"
---

# mdo — Native C-Stack Agent Workbench

> Full agent capabilities in a compact native app. Build, extend, and run it anywhere.
> See [README_zh.md](https://github.com/xywhsoft/mdo/blob/HEAD/README_zh.md) for the Chinese version.

mdo (墨斗) is a portable Agent workbench that layers a **native C stack** —
`xrt`, `xs`, `xllm`, `xllm-session`, and `xwork` — under a native HTML/CSS/JavaScript
frontend. Business logic is written in C, compiled into a single TCC unity entry, and
hosted by an `xs` runtime that renders the UI in a WebView. The result is a fast,
self-contained desktop / mobile / server app with a full local-agent feature set.

Integrate external systems through the opt-in [Service API](https://github.com/xywhsoft/mdo/blob/HEAD/docs/service/local-api.zh-CN.md), [OpenAPI 3.1](https://github.com/xywhsoft/mdo/blob/HEAD/docs/service/openapi.json), [Python client and MCP adapter](https://github.com/xywhsoft/mdo/blob/HEAD/docs/service/integrations.zh-CN.md).

---

## ✨ Highlights

### 🪶 Compact Native Runtime
Reference sizes for the 0.7.0 artifacts in the repository root (1 MiB = 1,048,576 bytes):
