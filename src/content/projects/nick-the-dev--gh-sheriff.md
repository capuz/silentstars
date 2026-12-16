---
repo: "nick-the-dev/gh-sheriff"
name: "gh-sheriff"
description: "Sheriff: GitHub-enforced review, merge and work-state rules for AI-agent teams. One command: gh sheriff install."
readmeQualityOk: true
url: "https://github.com/nick-the-dev/gh-sheriff"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "code-review", "gh-extension", "github-actions", "ai-code-review", "ci", "claude-code", "coding-agents", "devops", "github-app"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-22T06:48:05Z"
lastCommitAt: "2026-12-16T16:25:32Z"
lastReleaseAt: "2026-12-15T18:05:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 53
maintainers: ["nick-the-dev", "nick-the-dev-agents[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1467292832/350cbd68-320e-473d-83ba-b1c800bf8e1d"
---

A GitHub CLI extension that reviews every pull request with AI in CI,<br>
  and only lets it merge when the review passes.

> **Warning**
>
> **Beta.** Sheriff is in active development. Behaviour, settings and messages can change with any update, and an update
> can break your setup. Pin a release if you need to decide when changes reach you ([Updates](#updates)).

Sheriff is for repositories where AI agents open pull requests. One command sets up:

- a smart model's plan on each task issue, before work starts ([Planning](#planning));
- an AI review on every push: an optional cheap model first, and a smart model only if that passes;
- a ruleset that blocks merging until the review passes, admins included;
- task tracking with Issues and a Projects board, where each task's status follows its pull request and your deploys,
  and an agent claims a task before starting it so no two agents take the same one ([Picking work](#picking-work)).

It is built entirely on GitHub (Actions, a GitHub App, rulesets, Issues, Projects), so it works with any agent tool,
such as Claude Code, Codex or LobeHub, and with people.
