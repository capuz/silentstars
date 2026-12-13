---
repo: "zekiriabd/SDD_Lite"
name: "SDD_Lite"
description: "Specification driven development"
readmeQualityOk: true
url: "https://github.com/zekiriabd/SDD_Lite"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 54
forks: 4
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-05-08T17:47:34Z"
lastCommitAt: "2026-12-13T18:18:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 8
maintainers: ["zekiriabd"]
openGraphImageUrl: "https://opengraph.githubassets.com/5abc080ee6004274eb007ec1592adb5ba40dd526344fa0a779b57563ecc9543d/zekiriabd/SDD_Lite"
---

# SDD Lite — Spec-Driven Development for Claude Code

**The framework that refuses to ship code nobody validated — with a single
command.**

> **SDD Lite `lite-0.2.0-dev`** — derived from SDD-Pro v7.0.0 GA, reduced to
> spec-driven development. See
> [VERSIONING](https://github.com/zekiriabd/SDD_Lite/blob/HEAD/.sdd/docs/VERSIONING.md) · [CHANGELOG](https://github.com/zekiriabd/SDD_Lite/blob/HEAD/.sdd/docs/CHANGELOG.md).
>
> 🇫🇷 [Version française](https://github.com/zekiriabd/SDD_Lite/blob/HEAD/README.fr.md). Agent entry point:
> [.claude/CLAUDE.md](https://github.com/zekiriabd/SDD_Lite/blob/HEAD/.claude/CLAUDE.md).

---

## In 30 seconds

Coding assistants start from the code and work back to the intent. SDD Lite
enforces the opposite path and **locks it with deterministic gates**:

```
Questionnaire (first run) → project profile
  └─ User Stories of the lot (stable IDs, Given / When / Then criteria)
       └─ Technical plans
            └─ Code, story by story (backend → API gate → frontend → tests)
                 └─ QA + reviews (compliance, security, code, architecture)
                      └─ Delivery authorised only on signed evidence
```
