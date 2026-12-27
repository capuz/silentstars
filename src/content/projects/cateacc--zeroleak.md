---
repo: "CatEacc/ZeroLeak"
name: "ZeroLeak"
description: "Anti-ban isolated sandbox for Claude / ChatGPT / Codex: 108KB Docker-free single-file EXE; also includes a Docker browser with physical network-cutoff lock and a Linux desktop"
originalDescription: "Claude / ChatGPT / Codex 防封隔离沙箱：108KB 免 Docker 单文件 EXE，另有带物理断网锁的 Docker 浏览器与 Linux 桌面"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/CatEacc/ZeroLeak"
homepage: "https://cateacc.github.io/posts/claude-docker-sandbox-guide/"
language: "C#"
languages: ["C#", "Shell"]
languagePcts: [30, 20]
topics: ["chatgpt", "claude", "codex", "sandbox", "anti-ban", "claude-code", "docker", "kill-switch", "privacy", "residential-proxy"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 25
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-12-19T16:36:52Z"
lastCommitAt: "2026-12-27T15:26:35Z"
lastReleaseAt: "2026-12-27T15:26:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 60
maintainers: ["CatEacc"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5ed08a76b8b53ef7e88793d11419020176a968d81e5cb23e69203da6cd40959/CatEacc/ZeroLeak"
---

**Zero-leak anti-ban isolated sandbox for Claude / ChatGPT / Codex**: Many people buy clean US nodes or even genuine residential broadband, yet still get banned in bulk because browsers leak cookies, proxies briefly drop and fall back to a domestic IP, macOS Keychain residue remains, or terminals connect directly. This tool is designed specifically to isolate these leaks.

# One-click install and launch (no manual git clone needed)

### Step 1: Copy the one-line master command for your system, paste it into the terminal and press Enter

**Windows (open PowerShell, paste and press Enter, and the master control menu will appear):**

```powershell
irm https://raw.githubusercontent.com/CatEacc/ZeroLeak/main/install.ps1 | iex
```

**macOS / Linux (open a terminal, paste and press Enter):**

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/CatEacc/ZeroLeak/main/install.sh)
```

If you use `Claude Code` / `Codex` / `Antigravity`, you can also install the Skill directly or send the prompt below to have the AI help you choose a mode and deploy:

```bash
npx skills add CatEacc/ZeroLeak
```
