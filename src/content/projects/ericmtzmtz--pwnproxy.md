---
repo: "ericmtzmtz/pwnproxy"
name: "pwnproxy"
description: "An open, local-first security testing platform for pentesters, AI agents, CI/CD pipelines, and teams."
readmeQualityOk: true
url: "https://github.com/ericmtzmtz/pwnproxy"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["network", "network-analysis", "network-security", "pentest", "pentest-tool", "pentesting", "proxy", "redteam", "redteaming"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-05-22T20:40:13Z"
lastCommitAt: "2026-12-29T23:03:28Z"
lastReleaseAt: "2026-12-29T03:59:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 52
maintainers: ["ericmtzmtz", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f0e73112566a9a4a315c76fc20335634f2dd78400045b30a216f8057634a727/ericmtzmtz/pwnproxy"
---

An open, local-first security testing platform for pentesters,
  AI agents, CI/CD pipelines, and teams.

---

## Security testing is no longer a desktop-only workflow

Traditional security tools were designed around a single tester using a desktop interface.

pwnproxy is built around a shared security testing engine that can be controlled through a Web UI, terminal, TUI, REST API, WebSocket streams, CI/CD pipelines, or AI agents through MCP.

```text
                    ┌─────────────────────┐
                    │    pwnproxy core    │
                    │                     │
                    │ Proxy · Scanners    │
                    │ Repeater · Intruder │
                    │ Sessions · Plugins  │
                    └──────────┬──────────┘
                               │
       ┌───────────┬───────────┼───────────┬───────────┐
       ▼           ▼           ▼           ▼           ▼
      CLI         TUI        REST API   WebSocket      MCP
       │           │           │           │           │
  Pentesters   Pentesters   Automation   Teams      AI Agents
```
