---
repo: "tymshe/bb-plugin-antigravity-plus"
name: "bb-plugin-antigravity-plus"
description: "Turn Antigravity CLI into a native BB provider with persistent instructions, tip forking, /compact, low-to-max reasoning, and a live /swarm board."
readmeQualityOk: true
url: "https://github.com/tymshe/bb-plugin-antigravity-plus"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [57, 43]
topics: ["acp", "antigravity", "bb-plugin", "cli", "gemini", "swarm"]
stars: 7
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-11-23T21:17:56Z"
lastCommitAt: "2026-12-07T10:32:14Z"
lastReleaseAt: "2026-11-28T15:44:35Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 70
maintainers: ["tymshe", "dionis-d", "mturilin"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f0a002007e6e9a92e3bf3298e76a6a23654a311e00f165fe069a7ea59f8372f/tymshe/bb-plugin-antigravity-plus"
---

Upgrade BB's built-in Antigravity ACP into a full native provider with 5h/7d quotas, Auto and <code>/plan</code>, thread forking, and a live <code>/swarm</code> board.

---

BB `0.51+` includes a built-in Antigravity ACP provider for basic chat, manual `/compact`, and `low` through `xhigh` reasoning, then leaves out the workflow you rely on every day. You fly blind without quota meters or automatic quota and 5xx retries, instructions stop refreshing after reloads, Auto mode, `/plan`, question cards, and thread forking are unavailable, and `/swarm` prints a dead `alt+s` terminal hint.

**Antigravity Provider +** (`antigravity-plus`) closes those gaps on your existing [Antigravity CLI](https://antigravity.google/docs/getting-started?tab=cli) (`agy`) subscription and login, with no extra API keys or custom ACP JSON. It installs side by side under `antigravity-plus` without touching existing threads and never reads your credentials or keychain. Verified on macOS (`agy 1.5.24`, BB Desktop `0.51.0`), Linux (`agy 1.5.14`), and Windows (`agy 1.5.1+`).

## Quick install

```sh
bb plugin install antigravity-plus
```
