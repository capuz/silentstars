---
repo: "SCPgamerscp/ymm4MCP"
name: "ymm4MCP"
description: "This is an MCP for Yukkuri MovieMaker 4. In the future, I want to be able to create Yukkuri videos fully automatically."
originalDescription: "ゆっくりムービーメーカー4のMCPです。将来的にはゆっくり動画を全自動で作れるようにしたいです。"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/SCPgamerscp/ymm4MCP"
language: "Python"
languages: ["Python", "C#"]
languagePcts: [71, 27]
topics: ["mcp", "mcp-server", "model-context-protocol", "ymm4-plugin", "ymm4-mcp", "ymm4"]
stars: 35
forks: 8
openIssues: 10
closedIssues: 14
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-26T05:58:21Z"
lastCommitAt: "2026-11-04T03:28:59Z"
lastReleaseAt: "2026-06-30T15:01:18Z"
status: "quiet"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 46
maintainers: ["SCPgamerscp"]
openGraphImageUrl: "https://opengraph.githubassets.com/cde6b070407d6255a24673dedccdd7f9d7284b263425176a9098c5ff899a74a8/SCPgamerscp/ymm4MCP"
---

# YMM4 MCP Plugin

This plugin lets Claude operate Yukkuri MovieMaker4 (YMM4) via MCP.
While watching the video and listening to the audio, the AI automatically generates Yukkuri commentary, explainer, comedy skit, and story videos.

```
[Claude] ←MCP(stdio)→ [Python MCP server] ←HTTP(8765)→ [YMM4 C# plugin] ←internal API→ [YMM4 main application]
```

---

## 🚀 Getting Started (Windows)

> **About the unreleased development version (confirmed 2026-10-29):** The current [GitHub Releases](https://github.com/SCPgamerscp/ymm4MCP/releases) do not yet publish the `YMM4McpPlugin-*.ymme` and `YMM4McpServer-*.zip` pair required by the steps below (the existing `ver1` / `ver2` are not applicable distributions). Therefore, the "Download from Releases" steps below are **steps for after the official public release**. To try the development version, open [Actions → Package YMM4 plugin](https://github.com/SCPgamerscp/ymm4MCP/actions/workflows/package-ymme.yml), and from the **successful run of the same build**, extract the `ymm4mcp-ymme` artifact (you may need to sign in to GitHub), then use the included `.ymme` and server ZIP from that same build.
