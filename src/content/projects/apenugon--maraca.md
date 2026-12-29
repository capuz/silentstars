---
repo: "apenugon/maraca"
name: "maraca"
description: "Zero-Bazel package manager, formal proof verifier & MCP server for Rattle + AnTT — backed by 3,525+ verified packages on maraca.dev"
readmeQualityOk: true
url: "https://github.com/apenugon/maraca"
homepage: "https://maraca.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["formal-verification", "package-manager", "rattle", "rust", "mcp-server", "claude-code", "mcp", "proof-assistant", "security-advisories", "zero-bazel"]
stars: 5
forks: 3
openIssues: 3
closedIssues: 7
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-19T05:11:33Z"
lastCommitAt: "2026-12-29T13:51:11Z"
lastReleaseAt: "2026-12-24T04:38:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 73
maintainers: ["EliDeCo", "Aws-Abdulsattar", "apenugon"]
openGraphImageUrl: "https://opengraph.githubassets.com/109559d14bfdf8d0523a0ffef5a5a8f61b1dda9be11c1eb409682215f5664227/apenugon/maraca"
---

---

**Zero-Bazel package manager, formal proof verifier, and MCP server for Rattle + AnTT — prove packages in ~2 seconds instead of a 4-hour Bazel bootstrap.**

> **Note**
>
> **Unofficial & Research Preview.** `maraca` and [maraca.dev](https://maraca.dev) are independent community projects and are not affiliated with, sponsored by, or endorsed by Anthropic. Upstream Rattle and AnTT are unaudited research previews with known holes — do not use them in production or to verify untrusted code. See [Trust Model & Using Your Own Compiler](https://github.com/apenugon/maraca/blob/HEAD/docs/REFERENCE.md#trust-model--using-your-own-compiler).

---

## 30-Second Install

### Option 1: Homebrew (macOS Apple Silicon & Linux x86-64)

```sh
brew install apenugon/tap/maraca
```

### Option 2: One-line install (Linux x86-64, macOS Apple Silicon & Windows x86-64)

```sh
# Linux x86-64 & macOS Apple Silicon
curl -fsSL https://maraca.dev/install.sh | sh
```

```powershell
# Windows x86-64 (PowerShell 5.1+ / 7+)
irm https://maraca.dev/install.ps1 | iex
```
