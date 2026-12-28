---
repo: "agentcapsule/agent-capsule"
name: "agent-capsule"
description: "Capsule is your dynamic agent skill that be extracted from sessions in any harness and resumed in any harness."
readmeQualityOk: true
url: "https://github.com/agentcapsule/agent-capsule"
homepage: "https://agent-capsule.ai/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["agent", "container", "harness", "interoperable", "interoperable-context", "migration"]
stars: 286
forks: 26
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 10
createdAt: "2026-12-01T00:45:12Z"
lastCommitAt: "2026-12-28T05:49:28Z"
lastReleaseAt: "2026-12-21T14:22:09Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 78
undervaluedScore: 25
maintainers: ["MojoisMojo", "github-actions[bot]", "hharryz"]
openGraphImageUrl: "https://opengraph.githubassets.com/736eda300f5db6dddbb523bf774193325b96d96e8f4d835d3af40999486f46d4/agentcapsule/agent-capsule"
---

https://github.com/user-attachments/assets/2b8cc570-a00d-4618-8376-2a2160abf24a

**Agent Capsule** saves a conversation together with selected files, tool history and skills in a portable `.capsule` file. Switch machines or clients, or hand the work to a teammate who can see what you tried and why you chose the current approach.

| Goal | Start here |
| --- | --- |
| Continue coding in another client | Run `cap sessions` in your project, then `cap move 1 --to codex` to hand off the first session |
| Take your progress to another computer | Run `cap save 1 -t paper -o paper.capsule`. Transfer the file, then open it with `cap load paper.capsule --to pi --into ./paper-copy` |
| Find a decision from last month | Collect local chats with `cap recall --local`, then search with `cap history "cache"` |

## Installation

Use macOS or Linux for all workflows. Native Windows supports chat history in Codex, Claude Code and Antigravity with Node.js 22.13 or newer (24 recommended). Use WSL2 for other workflows and the Pi and DSH plugins.
