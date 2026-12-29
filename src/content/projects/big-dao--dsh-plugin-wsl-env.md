---
repo: "Big-Dao/dsh-plugin-wsl-env"
name: "dsh-plugin-wsl-env"
description: "Run a DeepSeek Harness session against a WSL distro: ctx.shell, ctx.fs and the GUI terminal served from inside the distro, sandboxed with bubblewrap"
readmeQualityOk: true
url: "https://github.com/Big-Dao/dsh-plugin-wsl-env"
homepage: "https://github.com/Big-Dao/dsh-plugin-wsl-env#readme"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [66, 29]
topics: ["cordis", "deepseek-harness", "dsh", "dsh-plugin", "windows", "wsl2", "ai-agent", "coding-agent", "deepseek", "linux"]
stars: 28
forks: 3
openIssues: 0
closedIssues: 153
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-02T04:31:48Z"
lastCommitAt: "2026-12-29T13:42:05Z"
lastReleaseAt: "2026-10-02T14:48:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 52
maintainers: ["Big-Dao", "github-actions[bot]", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/7629bd92a260d6a1572ff34b344eb156777161759a0dd4fb41f2a2349931d12f/Big-Dao/dsh-plugin-wsl-env"
discussionCount: 2
---

# dsh-plugin-wsl-env

**Run the Windows [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) desktop app natively inside WSL 2** — commands, files, and the GUI terminal execute inside your distro while the UI stays on Windows, sandboxed with `bubblewrap` and credential isolation, with zero in-distro servers or open ports.

**English** · [中文](https://github.com/Big-Dao/dsh-plugin-wsl-env/blob/HEAD/docs/README.zh.md)

[3-minute install](#install) · [Highlights](#why-this-plugin) · [Comparison](#how-it-compares) · [Sandbox & denyReads](#sandbox) · [Benchmarks](https://github.com/Big-Dao/dsh-plugin-wsl-env/blob/HEAD/docs/PERFORMANCE.md)

| Before: commands hit CMD/PowerShell and files cross a 9p share | After: desktop UI stays on Windows; commands, files & sandbox live in ext4 |
|---|---|
|  |  |

---
