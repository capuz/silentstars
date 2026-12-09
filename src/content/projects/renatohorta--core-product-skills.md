---
repo: "renatohorta/core-product-skills"
name: "core-product-skills"
description: "Core Product Skills — Fábrica de Software (CrewAI) e documentação em .context/"
readmeQualityOk: true
url: "https://github.com/renatohorta/core-product-skills"
language: "Python"
languages: ["Python"]
languagePcts: [86]
stars: 7
forks: 1
openIssues: 8
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-18T14:09:06Z"
lastCommitAt: "2026-12-09T17:14:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 59
undervaluedScore: 39
maintainers: ["renatohorta"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1a083a3ab5fe779985cabfd57427601abade3355e97571b40df3ed010b2ee0d/renatohorta/core-product-skills"
---

# Core Product Skills

## What this is

Core Product Skills is a set of **18 skills** for **Claude Code** and the
**Hermes Agent**. Together they bring the **Rational Unified Process (RUP)** into
the agent. It covers the whole path of a piece of software, from the first idea
to a reviewed delivery:

- discovery;
- requirements;
- a backlog of cards and a roadmap;
- test-first development;
- debugging;
- review;
- the RUP documentation;
- an audit that measures whether the tests actually catch bugs;
- a white-box security audit, a design system plus UI audit, and an evaluation of developers from their PRs.

**The agent you already use does the work** (ADR-0012). The skills never call a
model, need no API key and have no runtime dependency (Python standard library
only). Each skill hands the agent a *work packet*: the RUP roles, missions,
required artifacts and the context already recorded. The agent writes the
document, and the skill validates it and records it in the project's
`.context/` folder (ADR-0011). That folder is the single source of truth for
docs, cards, roadmap and decisions.
