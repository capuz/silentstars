---
repo: "c-w-z/commit-decision-record"
name: "commit-decision-record"
description: "Decision records without ADR files: each reason lives in its commit, docs show only the current state. A repo template for projects built with AI coding agents."
readmeQualityOk: true
url: "https://github.com/c-w-z/commit-decision-record"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["adr", "agent-skills", "agents-md", "ai-agents", "architecture-decision-records", "claude-code", "code-review", "codex", "coding-agents", "commit-messages"]
stars: 6
forks: 3
openIssues: 37
closedIssues: 29
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-11-27T09:19:52Z"
lastCommitAt: "2026-12-07T12:29:22Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 86
undervaluedScore: 52
maintainers: ["c-w-z", "RaV-u"]
openGraphImageUrl: "https://opengraph.githubassets.com/f788ac50ae5a65887c13c85717c8deda7f6e68023ca82a77d6e67b9d514a3bf0/c-w-z/commit-decision-record"
---

# commit-decision-record

A GitHub template repository for projects that people and AI coding agents build together. The docs show only the current decisions. The reason for each decision is in the commit that makes it.

> **Warning**
>
> This template is new and changes often. A change can remove or replace a rule, a check or a setup step. A repo that you make from the template does not get later changes ([#18](https://github.com/c-w-z/commit-decision-record/issues/18)). Note the commit that you copied. Before you take a later change, read the PRs that have `!` after the type in the title, for example `docs!:`.

## The problem

Code shows what a project does. It does not show why. Without the reason, a person or an AI agent can change a decision and break what it protected. An agent can also propose an option that the team rejected before.

A decision record keeps the reason. Records in separate files have two common problems:

- Old records stay in the repository. An AI agent searches the repository and reads them too, so it can act on an overturned decision.
- A record is one more step after the change. People skip it, or the record gets out of step with the code.
