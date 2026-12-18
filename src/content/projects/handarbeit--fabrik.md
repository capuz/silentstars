---
repo: "handarbeit/fabrik"
name: "fabrik"
description: "Drive Claude Code through an SDLC pipeline on your GitHub Project board — Specify → Research → Plan → Implement → Review → Validate. Human in the loop, or on it. A Go CLI for automated, issue-driven development. Docs → fabrik.handarbeit.io"
readmeQualityOk: true
url: "https://github.com/handarbeit/fabrik"
homepage: "https://fabrik.handarbeit.io"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["agentic", "ai-agents", "anthropic", "automation", "claude", "claude-code", "developer-tools", "devops", "github-issues", "github-projects"]
stars: 25
forks: 0
openIssues: 49
closedIssues: 1199
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-01T01:44:21Z"
lastCommitAt: "2026-12-18T22:17:59Z"
lastReleaseAt: "2026-07-24T23:54:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "community_hub"]
healthScore: 99
undervaluedScore: 52
maintainers: ["fabrik-dev-daemon[bot]", "arbeithand", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1197919741/2cda4b99-9c7d-414c-b034-a536ad7a4bf2"
discussionCount: 40
---

# Fabrik

Automated Claude Code SDLC driver powered by GitHub Issues and Projects.

Fabrik watches a GitHub Project board and drives Claude Code through configurable
workflow stages. Issues are the unit of work — the issue body is the spec, comments
are user input, and the board columns define the workflow.

**📖 Documentation, guides, and examples → [fabrik.handarbeit.io](https://fabrik.handarbeit.io)**

## Quick Start

Requires Go 1.27.3+, the [Claude Code CLI](https://docs.claude.com/en/docs/agents-and-tools/claude-code/overview), and a GitHub token with `repo` and `project` scopes.
