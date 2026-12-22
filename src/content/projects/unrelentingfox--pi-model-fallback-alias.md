---
repo: "unrelentingfox/pi-model-fallback-alias"
name: "pi-model-fallback-alias"
description: "A Pi extension that exposes stable alias/* role models backed by configurable provider/model chains."
readmeQualityOk: true
url: "https://github.com/unrelentingfox/pi-model-fallback-alias"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 5
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-09-04T17:50:25Z"
lastCommitAt: "2026-12-22T20:20:09Z"
lastReleaseAt: "2026-10-19T02:47:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 42
maintainers: ["unrelentingfox", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0fc82b4656fb7148efe7236d769e16d973ceb1f7f519d982c4442e0208f29b5b/unrelentingfox/pi-model-fallback-alias"
---

# Pi Model Fallback Aliases

A [Pi](https://github.com/earendil-works/pi) extension that exposes stable
`alias/*` role models backed by configurable provider/model chains. It adds
pre-output failover, configurable cooldown scope, latency controls, footer status, and
durable transcript warnings without owning target-provider credentials.

## Install

Requires Node 22.19 or newer and Pi. Development and validation use
`@earendil-works/pi-ai` 0.84.4, `@earendil-works/pi-coding-agent` 0.84.4,
and `@earendil-works/pi-tui` 0.85.1.

```bash
pi install npm:pi-model-fallback-alias
```

Run `/reload` in a live session after installation or changes to `$settings` or
alias definitions, including target chains.

## Configuration

Aliases live in `<agent-dir>/model-alias.json`, normally
`~/.pi/agent/model-alias.json`. Set `PI_MODEL_ALIAS_MAP` to use another file.
