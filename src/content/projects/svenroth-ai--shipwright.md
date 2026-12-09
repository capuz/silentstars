---
repo: "svenroth-ai/shipwright"
name: "shipwright"
description: "An AI software factory for Claude Code that you control. Every change is re-checked against what you decided, fail-closed."
readmeQualityOk: true
url: "https://github.com/svenroth-ai/shipwright"
homepage: "https://www.svenroth.ai/shipwright"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["ai-software-factory", "harness", "harness-engineering", "loop-engineering"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 12
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-03-20T15:36:27Z"
lastCommitAt: "2026-12-09T16:53:21Z"
lastReleaseAt: "2026-12-04T19:02:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 67
maintainers: ["svroch"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8fa1fcf6ae7a98c938f1eb552c345548491c9b562141db7fe1fb52ec87ba71e/svenroth-ai/shipwright"
---

# Shipwright SDLC

> ### Ship right, not just fast.

**AI can build your software now. The hard part is keeping it true to what you already decided, on every change, not just the first.**

Shipwright is **an AI software factory that you control**. You set the intent and you check the result; everything in between (plan, build, test, security, review) runs in the factory without you standing in it. On every change it checks the work back against your baseline (requirements, architecture, past decisions) and won't let through a change that silently drops a requirement or reverses a call you already made. That is enforced in code, not left to the model to remember; the traceability and audit trail just fall out of it.

```
/shipwright-iterate "Add a dark mode toggle"
```

**What comes with it:** a failing test written first, the change, your specs and traceability updated to match, and a clean Conventional-Commit PR, security-scanned and gated on green checks. Nothing you'd already settled gets quietly undone.
