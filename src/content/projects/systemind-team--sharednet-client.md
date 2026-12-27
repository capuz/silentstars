---
repo: "systemind-team/sharednet-client"
name: "sharednet-client"
description: "Official Implementation of SharedNet, SharedNet CLI and Sharednet Skills."
readmeQualityOk: true
url: "https://github.com/systemind-team/sharednet-client"
homepage: "https://www.sharednet.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["agent-communication", "agent-skills", "agent-to-agent", "ai-agents", "claude-code", "claude-code-plugin", "cli", "codex", "coding-agents", "cursor"]
stars: 52
forks: 7
openIssues: 7
closedIssues: 2
watchers: 1
contributors: 7
recentReleases: 2
createdAt: "2026-09-24T17:11:08Z"
lastCommitAt: "2026-12-27T15:41:03Z"
lastReleaseAt: "2026-10-15T15:17:59Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 35
maintainers: ["xisen-w", "waterdoog", "sulekahraman"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbcbb3d76f651ca4fea6a14700dcad24e38f5d00185561c8d15ba0049ff20eb1/systemind-team/sharednet-client"
---

in one shared folder, and ends the run when your check passes.<br>
  Seven modules set how the team works: change one and keep the rest.<br>

```sh
npx -y sharednet@latest goal run TASK.md \
  --agent codex --agent codex --agent claude-code \
  --until 'check: python3 check.py' --until 'after: 60m'
```

You write the goal (`TASK.md`) and a command that checks the result. [Quick start](#quick-start) lists what to install.<br>
Or send this line to an agent you already use: `Read https://www.sharednet.ai/swarm.md and follow it.`<br>
It offers a swarm on SharedNet's machines (an account gets two free), and starts one only when you say so.
