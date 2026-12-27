---
repo: "Constantine3/rjaq"
name: "rjaq"
description: "A jq-style CLI for JSON and JSONL, written in 100% Native Rattle. Stream and summarize large AI agent traces and model context logs with low memory use."
readmeQualityOk: true
url: "https://github.com/Constantine3/rjaq"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["ai-agents", "cli", "jaq", "jq", "json", "jsonl", "rattle", "streaming"]
stars: 47
forks: 25
openIssues: 42
closedIssues: 212
watchers: 6
contributors: 18
recentReleases: 10
createdAt: "2026-12-19T10:28:27Z"
lastCommitAt: "2026-12-27T15:41:06Z"
lastReleaseAt: "2026-12-20T07:04:34Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 97
undervaluedScore: 46
maintainers: ["Constantine3", "wauwaya", "ForeverEnjoy"]
openGraphImageUrl: "https://opengraph.githubassets.com/f26dae074b1e0295e2434b98e4ac7f2a22ae67b3418a818323119fffeb43ea2e/Constantine3/rjaq"
---

# <img src="https://raw.githubusercontent.com/Constantine3/rjaq/HEAD/docs/rjaq-banner.svg" width="100%" alt="rjaq">

English | [简体中文](https://github.com/Constantine3/rjaq/blob/HEAD/README.zh-CN.md)

**Keep the logs local. Give your agent just the answer.**

rjaq is a JSON and JSONL command-line tool for AI agents. Your agent runtime can run [jq filters](https://github.com/Constantine3/rjaq/blob/HEAD/docs/compatibility.md) locally
to check token budgets, inspect MCP calls or pass a failed span ID to another agent.

[Install](#install) · [Benchmarks](#benchmarks) · [Examples](#agent-workflows) · [Guide](https://github.com/Constantine3/rjaq/blob/HEAD/docs/guide.md) · [Script upgrades](https://github.com/Constantine3/rjaq/blob/HEAD/docs/scripting.md)

```sh
printf '%s\n' \
  '{"tool":"search","status":"ok"}' \
  '{"tool":"weather","status":"error","error":"timeout","attempt":1}' |
  rjaq -c 'select(.status == "error") | {tool, error, attempt}'
# {"tool":"weather","error":"timeout","attempt":1}
```
