---
repo: "DuarteSantos8/agentdeck"
name: "agentdeck"
description: "Self-hosted browser terminal deck for long-running Claude Code and shell agents — every session is a   tmux session, so it survives the closed tab, the dropped VPN and a service restart."
readmeQualityOk: true
url: "https://github.com/DuarteSantos8/agentdeck"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [77, 21]
topics: ["ai-agents", "claude-code", "homelab", "nodejs", "self-hosted", "terminal", "tmux", "web-terminal", "websocket", "xterm-js"]
stars: 15
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-02T08:45:33Z"
lastCommitAt: "2026-12-16T09:11:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 12
maintainers: ["DuarteSantos8"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0b9c7d5d24665e986a5a9f0b431b15a36748b4136e6562461c3224faca5cc7b/DuarteSantos8/agentdeck"
---

**Terminals that survive the closed tab, the dropped VPN and a restart of the service — because they are real tmux sessions.**

       alt="Starting a Claude Code agent, closing its window, opening it again — the session kept running"
       width="900">

Start a shell or a Claude Code agent on your server, close the tab, walk away, come back on
your phone — it is still there, still running, still where you left it. Every session is a
**tmux** session, so nothing dies with your browser. No account, no cloud, no build step:
one Node process and a handful of static files.

## Why

Long-running agents do not fit the SSH-in-a-tab model. You start a Claude Code run, it works
for twenty minutes, and meanwhile your laptop sleeps, the VPN blips, or you simply want to
check on it from the couch. With a plain `ssh` that run is gone.

AgentDeck puts a thin browser layer on top of tmux instead. The browser is only a **viewer**:
sessions live on the host, keep running when nothing is attached, and reattach instantly from
any device on your network. Restarting the service does not kill them either.
