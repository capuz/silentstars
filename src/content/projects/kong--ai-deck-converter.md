---
repo: "Kong/ai-deck-converter"
name: "ai-deck-converter"
description: "Translates an AI Gateway entity-model YAML configuration into a Kong Gateway decK declarative configuration"
readmeQualityOk: true
url: "https://github.com/Kong/ai-deck-converter"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 5
forks: 6
openIssues: 8
closedIssues: 5
watchers: 1
contributors: 46
recentReleases: 0
createdAt: "2026-05-27T19:44:43Z"
lastCommitAt: "2026-12-14T09:38:05Z"
lastReleaseAt: "2026-07-24T09:23:45Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 63
maintainers: ["baumac", "mitchn82", "aboudreault"]
openGraphImageUrl: "https://opengraph.githubassets.com/eaedf29368eab48428859b227dba50ad52bc23dfa2992aea18f1ac6123762b46/Kong/ai-deck-converter"
---

# ai-deck-converter

Translates between an **AI Gateway entity-model** YAML configuration and a
**Kong Gateway decK** declarative configuration (`_format_version: "3.0"`), in
either direction.

The AI Gateway model is a higher-level abstraction; its entities are realized in
Kong via Gateway entities plus the AI plugins (`ai-proxy-advanced`,
`ai-mcp-proxy`, `ai-a2a-proxy`). This tool performs that lowering so you can
author at the AI-Gateway level and deploy with decK — and the reverse lifting,
so an existing decK config (including hand-written ones) can be recovered into
the AI Gateway entity model.

## Install / build

```sh
make build
```
