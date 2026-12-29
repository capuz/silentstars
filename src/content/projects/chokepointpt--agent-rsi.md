---
repo: "ChokepointPT/agent-rsi"
name: "agent-rsi"
description: "Let agents improve themselves from their own rollouts: iterate the algorithm on correct rollouts, and iterate the model and harness on wrong ones. Connects to llm-honing and reef."
originalDescription: "让 agent 从自己的 rollout 里自我改进：对的 rollout 迭代算法，错的 rollout 迭代模型和 harness。接 llm-honing 和 reef。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ChokepointPT/agent-rsi"
homepage: "https://chokepointpt.github.io"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 12
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-15T03:16:33Z"
lastCommitAt: "2026-12-29T08:06:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 22
maintainers: ["ChokepointPT"]
openGraphImageUrl: "https://opengraph.githubassets.com/889cedcfad55d20da5898c6b583ad12a2a6ed977fad3651e528cc4cf21b1aebf/ChokepointPT/agent-rsi"
---

# agent-rsi

A small framework that lets agents improve themselves from their own rollouts. Companion video: 《AI 替我交易 50 天》 (AI Trades for Me for 50 Days, ScalableX).

**In one sentence: use correct rollouts to iterate the algorithm, and use wrong rollouts to reflect on and iterate the model and harness.**

```
           ┌──────── correct rollouts ────────┐
rollout ──►│ registry → pre-set decision lines → paired judging (llm-honing) → scale up / go live │  slow: every step needs evidence
           └──────── wrong rollouts ────────┘
                 Postmortem: is the error in the algorithm, the model, or the harness?
                 ├─ model   → memory rules (read on every wake-up) → distilled samples → local small model
                 └─ harness → code guards / scheduled checks (same mistake, code prevents repeats)   fast: one mistake is enough
```
