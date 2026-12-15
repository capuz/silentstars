---
repo: "pixel365/gondon"
name: "gondon"
description: "Run coding agents in isolated, project-specific Docker environments"
readmeQualityOk: true
url: "https://github.com/pixel365/gondon"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["agentic-coding", "ai-agents", "claude-code", "coding-agents", "developer-tools", "docker", "docker-containers", "golang", "command-line-tool", "openai-codex"]
stars: 9
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-09-02T03:43:19Z"
lastCommitAt: "2026-12-15T09:53:55Z"
lastReleaseAt: "2026-11-13T16:54:36Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 43
maintainers: ["pixel365", "renovate[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/10d80bac87d669d105c47029df3aa6c0aeaef961f79dc7c453ae2697780d32b2/pixel365/gondon"
---

# GONDON (formerly agbx)

Run coding agents in isolated, reproducible Docker project environments with
controlled mounts and observable HTTP(S) egress.

[Releases](https://github.com/pixel365/gondon/releases/latest) ·
[Documentation](https://pixel365.github.io/gondon/) ·
[Security](https://github.com/pixel365/gondon/blob/HEAD/.github/SECURITY.md) ·
[Contributing](https://github.com/pixel365/gondon/blob/HEAD/CONTRIBUTING.md)

`gondon` runs coding agents in isolated Docker containers while
keeping the current project directory available as the agent workspace.

Supported providers are [Claude Code](https://docs.anthropic.com/en/docs/claude-code),
[Codex](https://learn.chatgpt.com/docs/codex/cli), and
[OpenCode](https://opencode.ai/docs/). The project is
intentionally small and configuration-driven, so additional providers and setup
steps can be added without changing the workflow.
