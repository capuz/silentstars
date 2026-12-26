---
repo: "HigorAlves/orc"
name: "orc"
description: "One command from “I want X” to a merged PR."
readmeQualityOk: true
url: "https://github.com/HigorAlves/orc"
homepage: "https://orc.novacstack.com/"
language: "TypeScript"
languages: ["TypeScript", "Shell"]
languagePcts: [49, 30]
topics: ["claude", "agentic-coding", "ai-agents", "anthropic", "claude-code", "claude-code-plugin", "code-review", "developer-workflow", "devtools", "git-workflow"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-01T14:39:35Z"
lastCommitAt: "2026-12-26T20:44:00Z"
lastReleaseAt: "2026-08-20T13:27:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 47
maintainers: ["HigorAlves", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c791235df1801a20a1f2e7399eb6ead9c6b74b45dea4145d5efb42ff18d2e0d/HigorAlves/orc"
---

The senior-developer workflow as a Claude Code plugin: <em>plan → implement → QA → ship → CI → release</em>,
  with guardrails that keep it off <code>main</code>, out of your git attribution, and on your own machine.

---

orc is a full-SDLC workflow plugin for Claude Code. It ships **92 curated skills, 30 composite slash commands, 35 specialist subagents, and 10 hook scripts**. The hooks enforce the discipline that the model would otherwise talk itself out of. They block commits to `main` and AI-attribution trailers, gate destructive git, pre-flight dependencies, and inject the rules at every session start. One command, `/orc:flow`, drives a feature from "I want X" to "PR merged", and `/orc:ci`, `/orc:release`, `/orc:deps` and `/orc:incident` cover what happens after.

It exists for one reason: every time a senior developer sits down, they already know how the next hour goes. Write the plan, watch the test fail, fix the cause, verify with evidence, ship the PR. orc encodes that loop.
