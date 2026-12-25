---
repo: "plus1998/Mori"
name: "Mori"
description: "Provides a more open, freer, and more humane development experience"
originalDescription: "提供更开放、更自由、更人性化的开发体验"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/plus1998/Mori"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-28T12:46:40Z"
lastCommitAt: "2026-12-25T10:52:19Z"
lastReleaseAt: "2026-09-10T19:49:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 62
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/d928de4953219128c0378a764d4b2ff906a8cc3792c661e6097a94a2cf3a31f7/plus1998/Mori"
---

---

## What it solves

- **No more juggling a pile of windows**: One desktop app runs **Codex**, **Claude Code**, **Pi**, **Antigravity (`agy acp`)**, and **Grok ACP** at the same time. Pick whichever you want for each conversation, and switch mid-way while carrying the context along.
- **Multiple accounts don't get mixed up**: Antigravity and Grok store their login state in separate directories. If isolation fails, it reports an error and reminds you, rather than quietly using the system default account. → [View isolation design](https://github.com/plus1998/Mori/blob/HEAD/docs/acp-isolation.md)
- **No subscription quota reverse proxy**: Codex uses the official OAuth + `codex app-server`, Antigravity uses `agy acp`, and Grok uses Grok ACP. It runs the official runtimes directly and only takes over the interface, approvals, and session management.
- **Never "pretends to remember" context**: When you continue a chat and the history session can't be found, it tells you directly that it can't pick up the thread, rather than quietly starting a new conversation to paper over it.
