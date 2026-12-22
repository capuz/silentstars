---
repo: "cristiangirlea/harness"
name: "harness"
description: "hrn: one Go binary that runs coding agents (Claude Code, Codex, Gemini, opencode, agy or its own API loop) in their own git worktrees, records every run, and lets you watch, replay and compare them. Standard library only; speaks MCP both ways."
readmeQualityOk: true
url: "https://github.com/cristiangirlea/harness"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["agent-harness", "ai-agents", "claude-code", "cli", "codex", "coding-agents", "git-worktree", "golang", "llm", "llm-evaluation"]
stars: 6
forks: 2
openIssues: 59
closedIssues: 446
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-09-18T22:32:16Z"
lastCommitAt: "2026-12-22T11:47:54Z"
lastReleaseAt: "2026-12-22T09:57:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 66
maintainers: ["cristiangirlea"]
openGraphImageUrl: "https://opengraph.githubassets.com/18a2a7f205f7debcc6a1a13842ce72e91802c7b1b7ee278b4144a36354841031/cristiangirlea/harness"
discussionCount: 0
---

# hrn: run coding agents, keep every run, compare them

**Problem.** Agent runs are hard to compare when their command logs, changes, and test results are scattered across different tools.

**Who it’s for.** Developers and platform teams running coding agents across several tasks, repositories, or backends.

**When to use it.** Use an agent CLI directly for a one-off task. Use HRN when you want to run the same tasks across backends, keep the evidence, or replay the comparison with the same checks.

**hrn** is one Go binary that hands a coding task to an agent (Claude Code, Codex, Gemini,
opencode, agy, or its own Anthropic API loop), saves everything that happened, and lets you
watch it live, replay it, run several in parallel, and score agents against each other.
You can also [test whether a lesson from one run helps on other tasks](#test-a-lesson-from-a-run)
before giving it to future agents.
