---
repo: "huanfine/claude-latch"
name: "claude-latch"
description: "Claude Latch Account Environment Guard — Fail-Closed account environment manager: 16-item environment audit, runtime watchdog, multi-account snapshot isolation, and node scanning"
originalDescription: "Claude Latch 账号环境守卫 — Fail-Closed 账号环境管理器：16 项环境审计、运行期看门狗、多账号快照隔离与节点扫描"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/huanfine/claude-latch"
homepage: "https://huanfine.github.io/claude-latch/"
language: "Python"
languages: ["Python", "Swift", "Shell"]
languagePcts: [32, 28, 27]
topics: ["claude", "claude-code", "macos", "network-security", "proxy", "swiftui"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 11
recentReleases: 10
createdAt: "2026-11-05T05:25:25Z"
lastCommitAt: "2026-12-21T19:47:51Z"
lastReleaseAt: "2026-11-29T06:12:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 63
maintainers: ["huanfine"]
openGraphImageUrl: "https://opengraph.githubassets.com/de85560dfcbcd0c9db06a3c3579aad2264aac0bbe69a247ac522aac90385ab33/huanfine/claude-latch"
---

# Claude Latch Account Environment Guard

Fail-Closed account environment manager that blocks real IP leaks before startup.

[English](https://github.com/huanfine/claude-latch/blob/HEAD/README.en.md) · [Docs map](https://github.com/huanfine/claude-latch/blob/HEAD/docs/README.md) · [Troubleshooting guide](https://github.com/huanfine/claude-latch/blob/HEAD/docs/troubleshooting.md) · [Release](https://github.com/huanfine/claude-latch/releases)

---

## What is this

Before launching Claude, it runs **16 environment audits**. If any hard-required check fails, the app is not launched. After launch, a runtime monitor watches the exit path and stops Claude whenever it changes. Account switching uses whole-directory snapshots (eight independent archives, A–H) instead of repeatedly logging in and out.
