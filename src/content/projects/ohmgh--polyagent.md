---
repo: "ohmgh/polyagent"
name: "polyagent"
description: "Lightweight multi-model orchestration for agents."
readmeQualityOk: true
url: "https://github.com/ohmgh/polyagent"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["agent-skills", "ai-agents", "claude-code", "claude-code-plugin", "codex", "delegation", "model-routing", "subagents", "antigravity", "codex-plugin"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-11-23T09:32:23Z"
lastCommitAt: "2026-12-29T11:55:55Z"
lastReleaseAt: "2026-12-27T08:48:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 34
maintainers: ["ohmgh"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c28f0955cda143c3745ccf968cd0767e2dbdb44f16a96b2c12a4cec254f4cf1/ohmgh/polyagent"
---

https://github.com/user-attachments/assets/f4a83425-429f-45c0-9128-8b976fe023a6

Polyagent decides which model does each piece of work in a coding agent session. Instead of
explaining it in a prompt, you write a profile: a few small tables that say which model and effort
handles each kind of task at each difficulty. The main agent hands matching work to the subagent
you chose, instead of doing everything on one model in one growing context.

What you get:

- Routing by task type and difficulty. A quick test run and a risky refactor do not have to go to
  the same model.
- Profiles instead of prompts. Plain TSV files, per user, repository or workflow, that you can
  review and share. The same tables work across supported hosts, and another host is a few more
  rows.
- An optional directive. Tell the main agent what to keep for itself instead of delegating, such as
  "keep quick tasks, and tasks that depend on this conversation, at root".
- Subagent reuse. A follow-up task goes back to the idle subagent that already has the context
  instead of starting a new one. You can turn this off.
- Fallbacks.
