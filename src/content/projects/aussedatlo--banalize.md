---
repo: "aussedatlo/banalize"
name: "banalize"
description: "Ban IPs from matching regex with multiple stream support"
readmeQualityOk: true
url: "https://github.com/aussedatlo/banalize"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [47, 45]
stars: 5
forks: 0
openIssues: 1
closedIssues: 9
watchers: 1
contributors: 6
recentReleases: 6
createdAt: "2024-08-31T20:29:49Z"
lastCommitAt: "2026-12-31T08:11:23Z"
lastReleaseAt: "2026-12-28T10:36:54Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 86
maintainers: ["aussedatlo-bot", "aussedatlo", "renovate-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c56795096c3d2c7b57c16f0c391a56ec8a54b9004d0992d96bf6dabca395b30/aussedatlo/banalize"
postedAt: "2026-09-13T08:33:41.998Z"
---

**A lightweight intrusion prevention system written in Rust.**

---

Banalize tails log files, extracts IP addresses via configurable regex patterns, and blocks offenders using `iptables` after a configurable number of matches within a time window.

## Architecture

```
apps/
  core/   — Rust binary  API + iptables integration   →  :6040
  ui/     — Vite + React dashboard (shadcn/ui)         →  :6041 (docker) / :5173 (dev)
```

## How it works

```
log file → regex match → IP extracted → threshold reached → iptables DROP rule
                                                          → auto-expires after ban_time
```
