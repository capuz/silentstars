---
repo: "DaBinBinah/croli-bridge"
name: "croli-bridge"
description: "This is the Magpie (喜鹊) plugin that reverse-proxies Croli Ai (鳄鱼头). It supports macOS, Windows, and Linux. Without downloading a client, you can proxy tokens into terminals such as DeepSeekHarness, hermes, Claude Code, and CodeX, and it includes automatic daily check-ins. · X/Twitter @yedabinbinah"
originalDescription: "这是鳄鱼头 Croli Ai 的反代喜鹊 Magpie 插件，支持 MacOS、Windows、Linux，不用下载客户端，就能代理 token 到 DeepSeekHarness、hermes、Claude Code、CodeX 等终端中使用，并且有每日自动签到 · X/推特 @yedabinbinah"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/DaBinBinah/croli-bridge"
homepage: "https://x.com/yedabinbinah"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["croli", "magpie", "magpie-plugin"]
stars: 21
forks: 4
openIssues: 8
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-10T04:46:35Z"
lastCommitAt: "2026-12-28T07:51:10Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 68
undervaluedScore: 22
maintainers: ["DaBinBinah"]
openGraphImageUrl: "https://opengraph.githubassets.com/dccc8f039aeab3869d27ef404c7ed3aa42c8fd69ab848417a9a702a850e3bf3a/DaBinBinah/croli-bridge"
---

# croli-bridge

**GitHub: [DaBinBinah/croli-bridge](https://github.com/DaBinBinah/croli-bridge)**

This is the Magpie (喜鹊) plugin that reverse-proxies Croli Ai (鳄鱼头). It supports macOS, Windows, and Linux. Without downloading a client, you can proxy tokens into terminals such as DeepSeekHarness, hermes, Claude Code, and CodeX, and it includes automatic daily check-ins.

> Community project, not an official Croli product. It uses Croli client's private protocol, so accounts may be restricted. Use your own judgment.

## Installation

```bash
magpie plugin add croli-bridge
```

After installing, find **Croli Bridge** in Magpie's providers, click “Log in to Croli account (web authorization)”, and click Allow in the browser. The model name is `croli-bridge/<模型>`. Select it directly in the terminal connected through Magpie.

Running Magpie on a server without a browser? Choose “Log in by pasting callback URL”: open the login link on your own computer and click Allow. The browser will redirect to a `127.0.0.1` page that won't open. Copy the entire string from the address bar and paste it back.
