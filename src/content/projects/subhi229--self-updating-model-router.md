---
repo: "subhi229/self-updating-model-router"
name: "self-updating-model-router"
description: "Agent skill that picks the best model and effort for every subagent from live Artificial Analysis rankings, and balances work across your AI subscriptions. Rankings refresh automatically. Claude Code, T3 Code, Codex."
readmeQualityOk: true
url: "https://github.com/subhi229/self-updating-model-router"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skills", "ai-agents", "artificial-analysis", "claude-code", "claude-skills", "codex", "llm", "model-router", "t3-code"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-09T12:43:48Z"
lastCommitAt: "2026-12-28T13:50:06Z"
lastReleaseAt: "2026-12-28T13:53:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 49
maintainers: ["subhi229"]
openGraphImageUrl: "https://opengraph.githubassets.com/8342e6b65d0db5347e5360bb1e349892b6e6811eef5532d3fa836909d427e67e/subhi229/self-updating-model-router"
---

# Self-Updating Model Router

**An agent skill that picks the best model and effort for every subagent, using live [Artificial Analysis](https://artificialanalysis.ai) rankings, and spreads the work across all your AI subscriptions so no single one runs out first.**

The rankings update themselves, and so does the model list. When a model overtakes the field on one kind of work, those tasks move to it, with no prompt to edit. When a new model ships, the router ranks it within a day of Artificial Analysis scoring it, and your agent adds the routes your subscriptions offer for it, checks that they answer, and starts routing to it, all without being asked.

Works with **Claude Code**, **T3 Code**, **Codex**, and any agent that loads `SKILL.md` skills.

---

## Why

Rules like "use Opus for hard work and Haiku for quick jobs" go stale within weeks. New models ship, prices change, and one subscription hits its weekly cap while another sits unused.

This router hard-codes no winner. It reads benchmark data, scores every model you can reach for the kind of task at hand, and picks:
