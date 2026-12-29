---
repo: "prokopis3/webrain"
name: "webrain"
description: "Rust CLI + MCP server for real-browser automation, crawling, structured extraction, and Cloudflare/CAPTCHA challenge handling. Local, one binary, 19 tools."
readmeQualityOk: true
url: "https://github.com/prokopis3/webrain"
homepage: "https://webrain.sh"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
topics: ["browser-automation", "lightpanda", "obscura", "web-automation", "web-scraping", "chrome", "ai-agents", "browser-agent", "captcha", "cloudflare"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-08-04T18:08:16Z"
lastCommitAt: "2026-12-29T17:58:01Z"
lastReleaseAt: "2026-08-08T14:35:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 85
undervaluedScore: 47
maintainers: ["prokopis3", "dependabot[bot]", "mintlify[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ab9fd16fcf190c9bea979edf4c5f7b7322f13e519969e81f27c9490771a1799/prokopis3/webrain"
fundingLinks: ["GITHUB:https://github.com/prokopis3", "BUY_ME_A_COFFEE:https://buymeacoffee.com/prokopis", "CUSTOM:https://paypal.me/deeplib"]
---

interaction, schema-typed extraction and crawling — as one static Rust binary over MCP, running locally
  on a Chrome you control, with persistent profiles and no hosted API.

https://github.com/user-attachments/assets/dd0caca3-a6b6-4526-9def-1ef1fedd30cd

## 🚀 Install

Paste this into Claude Code, Cursor, Copilot, Codex, DeepSeek Harness, or any agent with shell access:

```text
Install webrain from https://docs.webrain.sh/installation, run `webrain install` once,
register `webrain mcp` as a stdio MCP server in my client, then verify with `webrain doctor`
and call navigate + extract on https://example.com. Report both results.
```

Or install it globally with **npm or Bun** — Node 18+ / Bun, downloads and SHA-256-verifies the same release binary:

```bash
npm install -g @ixnk/webrain
# or
bun add -g @ixnk/webrain
webrain --version
```

Prefer a standalone binary, with no runtime toolchain?

```bash
# Linux / macOS
curl -fsSL https://raw.githubusercontent.com/prokopis3/webrain/main/scripts/install.sh | bash
```

```powershell
# Windows
irm https://raw.githubusercontent.com/prokopis3/webrain/main/scripts/install.ps1 | iex
```
