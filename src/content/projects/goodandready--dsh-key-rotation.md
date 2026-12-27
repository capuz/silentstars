---
repo: "GooDAnDReaDY/dsh-key-rotation"
name: "dsh-key-rotation"
description: "Per-provider API key rotation for DeepSeek Harness: key pools, automatic 429 rate-limit failover, cooldown probing & Settings UI"
readmeQualityOk: true
url: "https://github.com/GooDAnDReaDY/dsh-key-rotation"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["deepseek-harness", "dsh", "dsh-plugin"]
stars: 15
forks: 5
openIssues: 0
closedIssues: 17
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-08-18T08:35:29Z"
lastCommitAt: "2026-12-27T16:43:02Z"
lastReleaseAt: "2026-09-04T23:19:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 51
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/b2eec46499bd85357b253b5cfc9b54a5f51ef86aa204877ac51902d493911276/GooDAnDReaDY/dsh-key-rotation"
---

# 📦 @goodandready/dsh-key-rotation

      ⭐ <strong>If you like this plugin, please star it on GitHub</strong> — it shows me that the plugin is useful to you and motivates me to keep developing it.
      🐛 <strong>If you find a bug or would like to request a feature</strong>, open a GitHub issue in any language — I will review your proposal and implement useful suggestions in a future plugin version.

---

## ⚡ Overview & The Problem

### 🚀 What's New in v0.8.11 (One-click Updater & Quality Gate)

- **Plugin updater in Settings**: see current/latest version and update from the card without leaving DSH (`#307`).
- **Safer best-effort side effects**: intentional non-critical failures log at debug instead of silent empty `catch` (`#315`).
- **Theme-only client colors** and production-path test cleanup (`#311`, `#314`).
- **Leaner publication set**: agent-only files no longer ship in git/npm (`#308`).
