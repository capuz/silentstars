---
repo: "aloong-planet/claudecode-session-dispatcher"
name: "claudecode-session-dispatcher"
description: "cc-session-pool is a Claude Code plugin for macOS. A session can compact its own conversation with compact_self and is woken afterwards to carry on, and can read the size of its own context with context_usage. A dispatcher session manages a pool of worker sessions in Terminal windows."
readmeQualityOk: true
url: "https://github.com/aloong-planet/claudecode-session-dispatcher"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-16T05:34:00Z"
lastCommitAt: "2026-12-03T02:55:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 29
maintainers: ["zhoulf1006"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc2b5bd6150d3cfa803d414e8fec92d608aa5a495b5a664e273a572b9a739a77/aloong-planet/claudecode-session-dispatcher"
---

# claudecode-session-dispatcher

`cc-session-pool` is a Claude Code plugin with four jobs:

- **Every session gets the tool `compact_self`.** A session uses it to compact its own conversation, and is woken afterwards so that it carries on, without anyone typing `/compact` or telling it to go on.
- **Every session in which the plugin's mod runs gets the tool `context_usage`.** A session uses it to learn the size of its own context, as Claude Code's status line has it. Where Claude Code refuses the mod's tool, as it does in a session started with `--tools ""`, the session goes without it, and the reason is in Claude Code's debug log (`claude --debug`).
- **Every interactive session in which the plugin's mod runs is told of a stuck subagent.** Once a minute the mod looks at the session's subagents, without a model request. When neither the transcript nor the token count of one has changed for 11 minutes, the mod starts a turn in the session with a report that names it. It ends no subagent, and a report waits while a turn of the session is running.
- **A dispatcher session gets ten more tools.** With them it manages a pool of worker sessions that run in Terminal windows.
