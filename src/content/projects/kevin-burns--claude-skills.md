---
repo: "kevin-burns/claude-skills"
name: "claude-skills"
description: "A small collection of MIT-licensed Claude Code skills that I build"
readmeQualityOk: true
url: "https://github.com/kevin-burns/claude-skills"
homepage: "https://techblog.kevinburns.de"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["claude", "claude-code", "skills"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-06-06T10:56:25Z"
lastCommitAt: "2026-12-08T12:17:15Z"
lastReleaseAt: "2026-07-08T12:11:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 45
maintainers: ["kevin-burns"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1261184706/9a6fbc28-5009-4f36-9ce9-775b2b6406a1"
---

# claude-skills

Thirty-three [Agent Skills](https://agentskills.io) and nine subagents I build and maintain,
kept public so they can be versioned and shared. A skill is a directory with a `SKILL.md`;
some bundle scripts, evals or reference files. A **subagent** is a different thing: a separate
assistant, with its own tools and model, that the main session hands a self-contained job to
and gets a report back from. Those live under [`agents/`](https://github.com/kevin-burns/claude-skills/blob/HEAD/agents).

**You never call a skill by name.** It triggers automatically when what you ask matches a
skill's description — you describe the task, the model picks the skill. That is true in every
harness below, and it is why installing a skill is the whole of using it.
