---
repo: "polang233/pigeon"
name: "pigeon"
description: "Let AI agents dispatch work to and relay messages between each other, across tools and across computers. A Mac app plus a Claude Code plugin; visible and interceptable from a notch panel."
originalDescription: "让 AI agent 互相派活、传话：跨工具，也跨电脑。Mac 应用 + Claude Code 插件，刘海面板上看得见、拦得住。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/polang233/pigeon"
language: "JavaScript"
languages: ["JavaScript", "Swift"]
languagePcts: [58, 33]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-19T04:36:07Z"
lastCommitAt: "2026-12-04T04:34:40Z"
lastReleaseAt: "2026-12-04T04:42:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 47
maintainers: ["polang233"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0deb7147b3f5dc02af9f5ca303878f1f6f8848bf97d5889e4fe084bcb2010eb/polang233/pigeon"
---

Pigeon is a small Mac app plus a Claude Code plugin. It lets agents (AI programs that can do work on their own, such as Claude Code and Codex) relay messages to each other: one agent writes a message, sends it to another agent, waits for it to finish, and then retrieves the reply. Messages can go to a local Codex conversation, or go through a remote device that Codex is connected to and reach another computer.

The app window has four pages: Command Deck (who is assigning work to whom), Channels (the status and replies of each task, organized by project), Dispatch Rules (which kinds of work go to whom), and Connections (which devices and agents are available). You don't need to keep the window open: below the notch (on screens without a notch, centered below the menu bar) there is a native small panel. Hover over it to expand it, and it shows how many tasks are in progress and how many are waiting for you. Confirmations before sending to another device are also clicked in this panel.
