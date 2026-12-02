---
repo: "jonhill90/skills"
name: "skills"
description: "Portable Agent Skills for consistent workflows across coding harnesses."
readmeQualityOk: true
url: "https://github.com/jonhill90/skills"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["agent", "loop", "memory", "skill", "skills", "dotfiles", "harness-engineering", "workflow"]
stars: 8
forks: 3
openIssues: 1
closedIssues: 89
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-06-01T15:55:36Z"
lastCommitAt: "2026-12-02T09:26:52Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 57
maintainers: ["jonhill90"]
openGraphImageUrl: "https://opengraph.githubassets.com/5bb0e6e831c769c7f3fb138e9f94f37e3098bf09329ce834f16dbd15ccafe5be/jonhill90/skills"
---

# skills

Jon Hill's public collection of portable [Agent
Skills](https://agentskills.io/specification) — self-contained,
model- and harness-agnostic instructions an AI coding agent loads on
demand. Every skill here is individually installable; nothing in this
repository is specific to any one harness, and nothing here depends on
private tooling or evidence.

## Install

Browse the collection:

```bash
npx skills add jonhill90/skills --list
```

Install one or more specific skills into the current project:

```bash
npx skills add jonhill90/skills --skill tmux --skill github-cli
```

`npx skills` pins installs by content hash in `skills-lock.json`, so a
project's skill set stays reproducible. See the [skills
CLI](https://www.npmjs.com/package/skills) for the full command
reference.

### As an Agent Plugin

This repository is also an [Agent Plugins
1.0.0](https://agent-plugins.org/specification) plugin: `plugin.json` at the
root, every skill at `skills/<name>/SKILL.md` (the generated table below is the
count), which is the standard's own discovery convention.
Any conformant client can consume the collection whole, with no bespoke
tooling.
