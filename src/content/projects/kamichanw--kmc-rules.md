---
repo: "Kamichanw/kmc-rules"
name: "kmc-rules"
description: "A skill to improve LLM agent behavior based on my own preference."
readmeQualityOk: true
url: "https://github.com/Kamichanw/kmc-rules"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-27T12:35:15Z"
lastCommitAt: "2026-12-21T14:41:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 13
maintainers: ["Kamichanw"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9f5514963ed9b23ca93e6a79bae93acdabe0916138a20bc224760bd130502c5/Kamichanw/kmc-rules"
---

---

kmc-rules is an Agent Skill that teaches coding agents how Kamichanw writes Python codebases: how entry points and configuration are structured, how interfaces change, how code is organized and tested, and where outputs and records are filed. The goal is code that stays direct, configurable, and traceable.

## What it changes

| Area | Instead of | kmc-rules asks for |
|---|---|---|
| Configuration and entry points | `cfg.get("lr", 1e-4)` masking missing required values, duplicated config defaults, or thick entry points | Thin entry points (Click for CLIs, Hydra + `configs/` for complex configured experiments; ordinary typed defaults otherwise), boundary validation, and direct reads of required values |
| Interfaces | Compatibility shims or readers kept for legacy code or artifacts | Callers updated and legacy paths deleted (single live contract; manually rewrite old artifacts to the current schema if new code must read them); deprecation or migration paths only for published APIs with external callers |
