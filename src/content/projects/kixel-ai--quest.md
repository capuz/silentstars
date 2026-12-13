---
repo: "kixel-ai/quest"
name: "quest"
description: "A quest log for your repo and your agents: plans as Markdown files, explicit dependencies, and reviewable Git changes. For Claude Code and Codex."
readmeQualityOk: true
url: "https://github.com/kixel-ai/quest"
homepage: "https://kixel.quest"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["agent-skills", "ai-agents", "claude-code", "cli", "codex", "coding-agents", "git", "markdown", "project-planning", "roadmap"]
stars: 8
forks: 2
openIssues: 34
closedIssues: 280
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-09-19T19:31:49Z"
lastCommitAt: "2026-12-13T18:17:55Z"
lastReleaseAt: "2026-11-14T01:15:10Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 65
maintainers: ["kixelated", "dependabot[bot]", "steelhead99x"]
openGraphImageUrl: "https://opengraph.githubassets.com/8dc4d2aa273b2b794b2c253ab21837b48a1918ec22a4639528e7e5f956b3af10/kixel-ai/quest"
---

This workspace also contains the Cloudflare Worker for the internal Kixel Quest deployment. Development and deployment are documented in the [Worker README](https://github.com/kixel-ai/quest/blob/HEAD/packages/web/README.md).

# Quest

**A quest log for your repo and your agents.**

Readable plans, explicit dependencies, and reviewable Git changes. Quest keeps
your plans in your repository, so you and your agents read, claim, and finish
the same work. Each **quest** is a Markdown file scoped to one pull request: its
goal, what has been decided, and what stands in the way. A small TypeScript CLI
checks the links and dependencies. Skills help Claude Code and Codex plan the
work and set out on it.

It grew out of [MoQ](https://github.com/moq-dev/moq). This is the standalone
version, being built for use in other repositories.

**Early days:** validation, readiness, init/uninstall, and the planning,
execution, and merge skills are here. Release binaries are still being
built.
