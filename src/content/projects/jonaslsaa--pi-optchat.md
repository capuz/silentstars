---
repo: "jonaslsaa/pi-optchat"
name: "pi-optchat"
description: "Persistent infinite memory with profiles, background agents, and conversation imports for Pi."
readmeQualityOk: true
url: "https://github.com/jonaslsaa/pi-optchat"
homepage: "https://npmjs.com/package/pi-optchat"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["memory", "pi-extension", "optchat"]
stars: 464
forks: 43
openIssues: 23
closedIssues: 53
watchers: 1
contributors: 11
recentReleases: 10
createdAt: "2026-10-04T22:20:47Z"
lastCommitAt: "2026-12-21T14:43:34Z"
lastReleaseAt: "2026-10-05T18:47:23Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 92
undervaluedScore: 28
maintainers: ["jonaslsaa", "Oddly", "recallmenot"]
openGraphImageUrl: "https://opengraph.githubassets.com/37ac74158104638691ee321b25a5e4bd013eaee62c5ef88799f99473c3bc41e2/jonaslsaa/pi-optchat"
---

# pi-optchat

A Pi extension that gives you one endless chat per profile, remembered through a summary tree instead of compaction. It implements [Victor Taelin's OptChat recipe](https://gist.github.com/VictorTaelin/91837951a5ce5b38f341ec1ba1df6449).

> 🖥️ **Prefer a desktop app?** [OptChat for macOS and Linux](https://github.com/jonaslsaa/optchat-app) uses the same profiles and memory as your terminal.

- **Memory**: every message is kept, and each turn starts from a fresh context holding a bounded view of everything so far.
- **Profiles**: separate memories and instructions, such as `work` and `personal`.
- **Subagents**: delegate tasks to background agents, watch them live, and send them guidance.
- **Import**: bring in history from Claude Code (conversations and memories), Codex, Pi and [OMP](https://github.com/can1357/oh-my-pi), or ChatGPT.
- **Connected windows**: a second Pi window on the same profile becomes a subagent you talk to directly, or opens an existing background subagent. Ask a connected window to wrap up and hand back to Main. In the OptChat app you can also ask for a separate conversation to open in the background.
