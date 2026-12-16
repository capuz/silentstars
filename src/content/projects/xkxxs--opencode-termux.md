---
repo: "xkxxs/opencode-termux"
name: "opencode-termux"
description: "One-click installation of the official OpenCode CLI V2 on Termux: automatic switching to domestic mirrors, DNS probing and repair, no root / no proot, automatic updates and rollback"
originalDescription: "Termux 一键安装官方 OpenCode CLI V2：国内镜像自动切换 + DNS 探测修复，无 root / 无 proot，自动更新与回滚"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xkxxs/opencode-termux"
language: "Shell"
languages: ["Shell"]
languagePcts: [86]
topics: ["aarch64", "ai-coding", "ai-coding-agent", "android", "arm64", "bun", "china", "cli", "coding-agent", "developer-tools"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-08-11T08:26:20Z"
lastCommitAt: "2026-12-16T09:01:25Z"
lastReleaseAt: "2026-12-06T00:44:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 49
maintainers: ["xkxxs"]
openGraphImageUrl: "https://opengraph.githubassets.com/32f396a0f0d944723b95b4fe950467d5622ccbacd71a085756fa192cb35b38fd/xkxxs/opencode-termux"
---

# opencode-termux

**Run the official OpenCode on Android phones: one command, works on mainland China networks.**

One-click installation of the **official** OpenCode CLI **V2** on Termux (Android ARM64). It is a pure script solution and does not publish an npm distribution package.
**No root, no proot.** It automatically switches to a working mirror during installation, includes built-in DNS probing and repair, and automatically rolls back if an update fails.

> **China-specific optimizations**: Termux package repositories are automatically speed-tested and switched · the npm registry follows the local configuration · OpenCode package sources fall back across npm → GitHub Releases · the install script and dependencies automatically fall back across multiple mirrors · dns53 resolves DNS timeouts for musl programs on Android

## 30-second install

```bash
bash <(curl -fsSL https://gh-proxy.com/https://raw.githubusercontent.com/xkxxs/opencode-termux/main/install.sh)
```

After installation, you can use it directly in the current session:

```bash
opencode
```
