---
repo: "benmarte/talos"
name: "talos"
description: "Talos turns the issues you queue into merged pull requests: it validates, specs, builds test-first, reviews and merges each one. Any model, any agent CLI, GitHub, GitLab or Azure DevOps."
readmeQualityOk: true
url: "https://github.com/benmarte/talos"
homepage: "https://benmarte.github.io/talos/"
language: "Shell"
languages: ["Shell"]
languagePcts: [92]
topics: ["agentic-coding", "ai-agents", "automation", "azure-devops", "claude-code", "code-review", "devops", "github-automation", "gitlab", "issue-to-pr"]
stars: 5
forks: 1
openIssues: 7
closedIssues: 835
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-04T09:09:08Z"
lastCommitAt: "2026-12-19T16:44:41Z"
lastReleaseAt: "2026-08-11T13:55:13Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 63
maintainers: ["benmarte"]
openGraphImageUrl: "https://opengraph.githubassets.com/42be739ff460a18537cd5f68b0c05ed9c67e399ced69a44c7287bbaa41e4b46e/benmarte/talos"
---

# Talos

> *The bronze automaton that patrols your backlog.*

**[Website: benmarte.github.io/talos](https://benmarte.github.io/talos/)** · [Install](#install) · [Quickstart](#quickstart) · [Reference](https://github.com/benmarte/talos/blob/HEAD/docs/reference.md)

Talos turns the issues you queue into merged pull requests. Label an issue `pipeline:ready`, and Talos checks that it is real, writes a spec with acceptance criteria, has a developer agent build it test-first, reviews the pull request for quality and security, proves every criterion with your own tests, and merges it, posting each step on the issue and the PR. One queue, any model, any harness, any tracker.

Talos is an agnostic **issue-to-PR orchestrator**. Label an issue `pipeline:ready` and Talos walks it through validator, spec, developer, docs, review, security, QA and a squash merge, with your own test commands as the gate. It keeps nothing resident: the state lives in labels and comments on the issue and PR, plus a local events log.
