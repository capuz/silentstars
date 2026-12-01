---
repo: "awslabs/AutoHelix"
name: "AutoHelix"
description: "Run agents with protocols, not conversations."
readmeQualityOk: true
url: "https://github.com/awslabs/AutoHelix"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["agentic", "ai-agents", "automation", "claude", "code-optimization", "developer-tools", "llm", "optimization"]
stars: 38
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-07-07T21:58:46Z"
lastCommitAt: "2026-12-01T21:42:49Z"
lastReleaseAt: "2026-12-01T21:46:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 36
maintainers: ["mtrager", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1292818025/1c00ff5a-a75b-4c8f-9c5c-6f281b31b5e9"
---

One file sets the goal, the checks and what to observe.<br>
  The agent iterates until your budget runs out or the goal is met.<br>
  Track its progress through metrics, diffs and notes.

  works with <b>Claude Code · Codex · OpenCode</b>

## Quickstart

In your project (a git repository, git 2.29 or newer), with its environment active and
Claude Code, Codex or OpenCode installed:

```bash
pip install autohelix
```

**1. Set up.**

```bash
autohelix skill install --agent claude-code --scope user   # once (or codex, opencode)
```

Then ask your agent "Use AutoHelix to improve [goal]", in any app, IDE or terminal session.
In a terminal, `autohelix` starts one with the skill directly. The agent looks at your
project, proposes the checks and what to measure, and saves the protocol once you agree.

**2. Run.** The setup agent ends by suggesting a command and budget, for example:

```bash
autohelix run -n 3        # three iterations (or --cost 20, --time 2h)
```
