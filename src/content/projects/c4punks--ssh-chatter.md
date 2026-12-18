---
repo: "c4punks/ssh-chatter"
name: "ssh-chatter"
description: "SSH-Chatter: Diversi Dial(James Quick rev.) compatible new-born BBS System"
readmeQualityOk: true
url: "https://github.com/c4punks/ssh-chatter"
language: "C"
languages: ["C"]
languagePcts: [99]
topics: ["bbs", "ddial", "irc", "retro", "ssh-chat", "telnet", "tui", "chat-server", "chat-server-application", "terminal-based"]
stars: 41
forks: 1
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-10-13T09:13:36Z"
lastCommitAt: "2026-12-18T05:43:58Z"
lastReleaseAt: "2025-10-26T01:09:28Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 50
maintainers: ["gg582"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f7a5e695ae6b0b28d1b8443a10ad223891eb9125d98c526ba04a3a7c4f260b1/c4punks/ssh-chatter"
---

# SSH-Chatter: TUI Bulletin Board System in C

> ssh yournickname@chatter.pw

**General BBS Software**

SSH-Chatter has started from a C reimplementation of the Go [`ssh-chat`](https://github.com/gosuda/ssh-chat) server. It mirrors/extends the original behaviour while using modern C patterns and a small, testable core. The server listens for SSH/TELNET connections and places every authenticated user into a shared chat room that exposes the same command surface as the Go reference implementation.

*Do you know why it takes so long to understand C? Because it is an instinct.*
