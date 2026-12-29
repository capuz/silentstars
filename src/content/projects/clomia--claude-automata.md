---
repo: "clomia/claude-automata"
name: "claude-automata"
description: "An autonomous agent environment for Claude Code. 24/7 full self-driving: delegate everything and rest."
readmeQualityOk: true
url: "https://github.com/clomia/claude-automata"
homepage: "https://claude-automata.clomia.com/"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["claude-code", "claude-code-plugin"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-01T08:03:16Z"
lastCommitAt: "2026-12-29T15:46:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 56
maintainers: ["clomia"]
openGraphImageUrl: "https://opengraph.githubassets.com/307a74d8c53482c9b0d54699304a2de46afeb2205786cf27b94385a24e63976d/clomia/claude-automata"
---

An agent environment for Claude Code, modeled on human memory.<br>
  Hand it months of work and rest: it finishes in days.

English | [한국어](https://github.com/clomia/claude-automata/blob/main/README.ko.md)

---

Claude Code ends its turn the moment it believes it's finished, and loses the detail at the next compaction. claude-automata rebuilds it around the way human memory works:

| Plugin | Memory role |
|---|---|
| **ploop** | working memory: a single session sails autonomously for days, held to the goal you anchored it to |
| **tx** | consolidation: the screening gate into long-term memory (verify, CI, squash merge) |
| **refine** | re-grounding: large-scale workflows that eliminate technical debt |

Long-term memory is the repository's own git-tracked text, not a database. Recall is grep. Whatever never passes the gate dies with the loop, on purpose.

One more is off until you ask for it: **principles** puts a page on how to judge before the session and every agent it hires.

## Getting started

Enter the following instruction in Claude Code:
