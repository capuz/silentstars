---
repo: "clawnify/clawflow"
name: "clawflow"
description: "The n8n for agents. A declarative, AI-native workflow format that agents can read, write, and run."
readmeQualityOk: true
url: "https://github.com/clawnify/clawflow"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 13
forks: 5
openIssues: 3
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-03-18T22:07:34Z"
lastCommitAt: "2026-12-11T19:59:43Z"
lastReleaseAt: "2026-03-30T12:06:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 26
maintainers: ["pallaoro"]
openGraphImageUrl: "https://opengraph.githubassets.com/62f0681fdcc317d37e618aa809283cea907851f28edd6b8eeb3b445685b175c4/clawnify/clawflow"
---

> The n8n for agents. A declarative, AI-native workflow format that agents can read, write, and run — without infrastructure.

---

## Install

```bash
npm install @clawnify/clawflow
```

Or as an OpenClaw plugin:
```bash
openclaw plugins install @clawnify/clawflow
```

From source:
```bash
git clone https://github.com/clawnify/clawflow.git
cd clawflow && npm install && npm run build
```

---

## Why ClawFlow

Workflows today are written **for** agents, not **by** them. Visual canvas tools require humans to click nodes. Code-first orchestration frameworks have too much surface area for LLMs to generate reliably.

**ClawFlow is a workflow format designed from first principles for agents.** Three rules drove every design decision:

1. **An LLM must be able to write a valid workflow in a single turn.** If the format is too complex, agents hallucinate. If it's too simple, real workflows can't be expressed.

2. **The format is the asset, not the runtime.** Write once, run as an OpenClaw plugin today, run in a standalone server tomorrow.
