---
repo: "babo-jeonguk/paseo-usage-auto-resume"
name: "paseo-usage-auto-resume"
description: "Automatically resume Codex, Claude Code, Antigravity, and OpenCode agents in Paseo when usage limits reset."
readmeQualityOk: true
url: "https://github.com/babo-jeonguk/paseo-usage-auto-resume"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [74, 26]
topics: ["automation", "claude-code", "codex", "paseo", "paseo-plugin", "ai-agents", "antigravity", "auto-resume", "opencode", "usage-limits"]
stars: 6
forks: 7
openIssues: 4
closedIssues: 10
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-10-12T09:51:53Z"
lastCommitAt: "2026-12-29T10:27:27Z"
lastReleaseAt: "2026-11-16T16:42:06Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 74
maintainers: ["babo-jeonguk", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7c9178cf07d01da6c85bd06a5a4447fd6ee9b8efe93c6f486f3db3fa4a3ff34b/babo-jeonguk/paseo-usage-auto-resume"
---

# Usage Auto Resume

**Let Auto Resume handle the wait for usage limits to reset.**

If Codex, Claude, Antigravity or OpenCode hits a usage limit in the middle of a task, you can step away. This [Paseo](https://paseo.sh) plugin asks the same agent to pick up where it left off, so you don’t have to come back just to type “continue.”

[한국어](https://github.com/babo-jeonguk/paseo-usage-auto-resume/blob/HEAD/README.ko.md)

*Paseo web app with sample reservations.*

## How it works

The plugin schedules a resume in the same conversation. **Auto Resume** groups upcoming resumes by day across providers and workspaces.

- **Step away.** You can close the app. Keep the computer running the Paseo daemon awake. Reservations survive daemon and plugin restarts.
- **Come back early.** Send your own message to cancel the pending resume, or choose **Resume now** if the limit has already lifted.

At the scheduled time, the plugin checks whether it can send the message. If the agent needs your approval or input, the resume is canceled. Archiving the agent also cancels it.
