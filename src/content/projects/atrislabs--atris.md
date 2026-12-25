---
repo: "atrislabs/atris"
name: "atris"
description: "The operating system for agent teams: shared memory, workspaces, and tools that run entire operations across code, research, and business."
readmeQualityOk: true
url: "https://github.com/atrislabs/atris"
homepage: "https://atris.ai"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["agentic", "ai-agents", "ai-operating-system", "ai-workflow", "autonomous-agents", "claude-code", "cli", "coding-agent", "developer-tools", "llm"]
stars: 72
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-10-20T20:43:58Z"
lastCommitAt: "2026-12-25T10:46:47Z"
lastReleaseAt: "2026-05-01T21:27:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 48
maintainers: ["keshav55", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/9dfa63d5a0cbbc3f615e3c2db87a08a279aabe05de5103cdd1bb0762700d3328/atrislabs/atris"
discussionCount: 1
---

# atris

**atris**: you say what you want in plain words. atris builds it, checks it and shows you proof.

It adds an `atris/` folder to your repo that every coding agent reads before it works: a map of the code, a task list with proof, a daily log and the rules. Your next session, or a different agent, starts where the last one stopped.

## Start here

**You need**

- Node.js 22.13 or newer. Check with `node --version`.
- A project folder in git.
- A coding tool, installed and signed in: [Claude Code](https://claude.com/claude-code), Codex, Cursor or another agent that can run commands. It does the work.

You do not need an Atris account for any step in this section.

**1. Install and set up**

```bash
npm install -g atris
cd your-project
atris init
```

If the install is refused with a permission error, run `npx -y atris init` instead.
