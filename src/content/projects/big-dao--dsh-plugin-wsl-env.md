---
repo: "Big-Dao/dsh-plugin-wsl-env"
name: "dsh-plugin-wsl-env"
description: "Run a DeepSeek Harness session against a WSL distro: ctx.shell, ctx.fs and the GUI terminal served from inside the distro, sandboxed with bubblewrap"
readmeQualityOk: true
url: "https://github.com/Big-Dao/dsh-plugin-wsl-env"
homepage: "https://github.com/Big-Dao/dsh-plugin-wsl-env#readme"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [71, 23]
topics: ["cordis", "deepseek-harness", "dsh", "dsh-plugin", "windows", "wsl2", "ai-agent", "coding-agent", "deepseek", "linux"]
stars: 16
forks: 0
openIssues: 3
closedIssues: 120
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-02T04:31:48Z"
lastCommitAt: "2026-12-11T19:57:27Z"
lastReleaseAt: "2026-10-02T14:48:00Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 56
maintainers: ["Big-Dao", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cac533343da439af2c7d3418642a0360cb7bc843e543401e385b301fc607716f/Big-Dao/dsh-plugin-wsl-env"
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
