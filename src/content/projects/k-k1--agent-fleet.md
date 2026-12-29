---
repo: "k-k1/agent-fleet"
name: "agent-fleet"
description: "Self-hosted web console for running AI coding agents (Claude Code, Codex, Copilot, Antigravity, Cursor, Kiro, OpenCode) as a managed fleet: isolated per-user workspaces, git/SVN working copies, scheduling and usage accounting."
readmeQualityOk: true
url: "https://github.com/k-k1/agent-fleet"
homepage: "https://agent-fleet.org"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [65, 27]
topics: ["ai-agents", "claude-code", "coding-agent", "developer-tools", "docker", "go", "react", "self-hosted", "agent-orchestration", "ai-coding"]
stars: 18
forks: 8
openIssues: 250
closedIssues: 2620
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-06-26T03:13:01Z"
lastCommitAt: "2026-12-29T13:32:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 53
maintainers: ["k-k1", "codex", "taylor-saile"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1280888976/f24e72e5-87f2-418a-b077-b8f79062c055"
discussionCount: 2
---

# Agent Fleet — self-hosted operations for AI coding agents

English | [日本語](https://github.com/k-k1/agent-fleet/blob/HEAD/README.ja.md) · [agent-fleet.org](https://agent-fleet.org)

Agent Fleet runs AI coding agents on your infrastructure and lets you manage their
sessions from a browser. Members work in dedicated workspaces with persistent home
directories. They can run agents in parallel in Git worktrees or start sessions in
spaces without a repository. Sessions can keep running on the server while the browser is closed.

Agent Fleet supports Claude Code, Codex CLI, GitHub Copilot CLI, Antigravity CLI,
Cursor CLI, Grok Build, Kiro, OpenCode, Muse Code, Pi, and a built-in agent for llama.cpp.
Members use their own agent accounts where required. Execution methods and features
vary by agent. See the [agent capability matrix](https://github.com/k-k1/agent-fleet/blob/HEAD/guide/ref/agents.md).

## Install a release

Published packages are available in the [distribution repository](https://github.com/k-k1/agent-fleet-dist).
For prerequisites and a comparison of targets, see [Choose where to deploy](https://github.com/k-k1/agent-fleet/blob/HEAD/guide/operate/choose.md).
