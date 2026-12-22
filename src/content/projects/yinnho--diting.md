---
repo: "yinnho/diting"
name: "diting"
description: "Self-hosted Firecrawl & Playwright alternative in one Rust+V8 binary (zero Chromium). 7.1 MB cold, real per-iframe V8 realms, 81.2% WPT Tier-A, Firecrawl v1/v2, 15-tool MCP, WebMCP."
readmeQualityOk: true
url: "https://github.com/yinnho/diting"
homepage: "https://diting.aginx.net/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["ai-agents", "headless-browser", "rust", "v8", "web-scraping", "agent-browser", "playwright", "webmcp", "browser-automation", "cdp"]
stars: 22
forks: 2
openIssues: 0
closedIssues: 54
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-25T06:26:30Z"
lastCommitAt: "2026-12-22T08:54:58Z"
lastReleaseAt: "2026-11-06T07:38:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 54
maintainers: ["dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1432896607/1a729a81-64ac-407b-be1e-625aab5094e5"
discussionCount: 6
---

# Diting

English | [中文](https://github.com/yinnho/diting/blob/HEAD/README.zh-CN.md)

**The information engine built for agents.** One Rust binary, zero Chromium, zero Docker. See, read, find, act, remember.

```bash
brew install yinnho/tap/diting
# or universal 5-platform installer:
curl -fsSL https://diting.aginx.net/install.sh -o install.sh && sh install.sh
DITING_BIND=127.0.0.1:8089 diting  # → HTTP, CDP, Firecrawl v1/v2 & native WebMCP on :8089
diting mcp                         # → built-in MCP JSON-RPC 2.0 stdio server (15 tools, zero Node.js)
```

*1080p Launch Film: [EN (32s, 1080p)](https://diting.aginx.net/videos/diting-v0170-launch-en.mp4) · [中文 (32s, 1080p)](https://diting.aginx.net/videos/diting-v0170-launch-zh.mp4) · Live 47-suite WPT scorecard (`v0.18.1`: **83.24%** / `8,463 / 10,167`, **8 suites 100%**): [diting.aginx.net/wpt.html](https://diting.aginx.net/wpt.html) · [SCORECARD.md](https://github.com/yinnho/diting/blob/HEAD/tools/diting-wpt-runner/SCORECARD.md) · [Homepage](https://diting.aginx.net/)*
