---
repo: "PushkarDesai-06/LearnPath"
name: "LearnPath"
description: "Personalised learning path generator, AI-driven adaptive curriculum, assessments and tutoring"
readmeQualityOk: true
url: "https://github.com/PushkarDesai-06/LearnPath"
homepage: "https://learnpathxyz.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["ai", "learning", "roadmap"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-08T11:31:37Z"
lastCommitAt: "2026-12-04T19:52:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 81
undervaluedScore: 45
maintainers: ["PushkarDesai-06"]
openGraphImageUrl: "https://opengraph.githubassets.com/75449aa7fee7d5f62710f2df79385615bf1ce2dabb8dcbdf9d933d2b8c4feabb/PushkarDesai-06/LearnPath"
---

# LearnPath

**An adaptive learning platform that builds a curriculum around what you already know — and rebuilds it as you learn.**

A learner describes a goal in plain language. LearnPath clarifies it, diagnoses their
level with a generated diagnostic, authors a prerequisite-ordered curriculum, teaches it
with interactive lessons, and continuously reorders the path from measured mastery — with
a personal tutor that walks each lesson with them, block by block, and answers doubts
from the learner's own material.

---

## The core idea: the model writes, the system decides

Most "AI tutor" implementations hand the whole loop to the model — including what to teach
next. LearnPath draws a hard line through the middle:

| Concern | Owner | Where |
| --- | --- | --- |
| Authoring questions, lessons, explanations, tutoring | **LLM** | `lib/ai/agents/*` |
| Judging a free-text answer (verdict + confidence) | **LLM** | `lib/ai/agents/grading.ts` |
| Mastery, ordering, gating, what comes next | **Deterministic code** | `lib/domain/*` |
