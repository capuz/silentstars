---
repo: "Constantine3/rjaq"
name: "rjaq"
description: "A jq-style CLI for JSON and JSONL, written in 100% Native Rattle. Stream and summarize large AI agent traces and model context logs with low memory use."
readmeQualityOk: true
url: "https://github.com/Constantine3/rjaq"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["ai-agents", "cli", "jaq", "jq", "json", "jsonl", "rattle", "streaming"]
stars: 35
forks: 17
openIssues: 95
closedIssues: 105
watchers: 5
contributors: 3
recentReleases: 10
createdAt: "2026-12-19T10:28:27Z"
lastCommitAt: "2026-12-26T11:56:06Z"
lastReleaseAt: "2026-12-20T07:04:34Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 44
maintainers: ["wauwaya", "Constantine3", "AyushX1602"]
openGraphImageUrl: "https://opengraph.githubassets.com/698810078d4246ebb06eb4ccd5ead4030f6e7e6ab0e2327b7ce06351f2238b28/Constantine3/rjaq"
---

# <img src="https://raw.githubusercontent.com/Constantine3/rjaq/HEAD/docs/rjaq-banner.svg" width="100%" alt="rjaq">

English | [简体中文](https://github.com/Constantine3/rjaq/blob/HEAD/README.zh-CN.md)

**Keep the logs local. Give your agent just the answer.**

rjaq is a JSON and JSONL command-line tool for AI agents. Use familiar
[jq filters](https://github.com/Constantine3/rjaq/blob/HEAD/docs/compatibility.md) to find a timeout, count tokens or
summarize a run before sending anything to the model.

[Install](#install) · [Benchmarks](#benchmarks) · [Examples](#agent-workflows) · [Guide](https://github.com/Constantine3/rjaq/blob/HEAD/docs/guide.md) · [Script upgrades](https://github.com/Constantine3/rjaq/blob/HEAD/docs/scripting.md)

```sh
printf '%s\n' '{"tool":"search","status":"ok"}' \
  '{"tool":"weather","status":"error","error":"timeout","attempt":1}' |
  rjaq -c 'select(.status == "error") | {tool, error, attempt}'
# {"tool":"weather","error":"timeout","attempt":1}
```
