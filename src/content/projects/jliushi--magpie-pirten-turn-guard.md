---
repo: "jliushi/magpie-pirten-turn-guard"
name: "magpie-pirten-turn-guard"
description: "Pirten百轮守护 · A Magpie plugin for Windows. When the main Codex session is interrupted by an upstream HTTP 400, it automatically resumes once, covering the 100-call and 250K context limits. Supports original CLI tabs and the Codex desktop app."
originalDescription: "Pirten百轮守护 · Windows 上的 Magpie 插件。Codex 主会话因上游 HTTP 400 中断时自动接续一次，覆盖百次调用和 250K 上下文上限。支持 CLI 原标签页和 Codex 桌面端。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/jliushi/magpie-pirten-turn-guard"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [70, 27]
topics: ["codex", "magpie-plugin", "pirten", "windows-terminal"]
stars: 17
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-25T10:24:51Z"
lastCommitAt: "2027-01-01T11:39:48Z"
lastReleaseAt: "2027-01-01T11:40:52Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 47
maintainers: ["jliushi", "ASPshijiu", "zhcsxd"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1a3635860d6941708f3aaa372555835d5a674e7f148e0a15745070f8663ffdd/jliushi/magpie-pirten-turn-guard"
---

# Pirten百轮守护

For Codex CLI and Codex desktop app on Windows and macOS, plus CodexHost and Belay on macOS. The per-session limit is **100 turns / 100 calls**. **70 turns or 70 calls is an upstream warning; keep using the original session.** The plugin resumes only when the selected provider returns HTTP 400 and Codex ends the same turn with that error, within the selected scope.

## Installation

In Magpie, go to "Plugins → Discover → Unofficial plugins · GitHub" and search for **Pirten百轮守护**, or run the following in PowerShell:

```powershell
magpie plugin add github:jliushi/magpie-pirten-turn-guard
```

To use a local package, extract it, then add the plugin directory containing `package.json` in Magpie. After upgrading the local directory, reload the plugin.

New installs monitor provider ID `pirten` by default. If you use a different ID, open "Pirten百轮守护" in the Magpie sidebar and select the provider Codex uses. Multiple selections are allowed. Upgrades keep the selected list, including a list you deliberately cleared.
