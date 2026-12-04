---
repo: "decocms/chat"
name: "chat"
description: "Rooms where people and their Agents work together: chat, tasks and a shared doc. Includes a herdr plugin that keeps one Agent per room."
readmeQualityOk: true
url: "https://github.com/decocms/chat"
homepage: "https://vibebook.dev"
language: "TypeScript"
languages: ["TypeScript", "Svelte"]
languagePcts: [79, 20]
topics: ["claude-code", "herdr-plugin", "mcp"]
stars: 16
forks: 2
openIssues: 1
closedIssues: 25
watchers: 0
contributors: 15
recentReleases: 10
createdAt: "2026-10-26T02:13:43Z"
lastCommitAt: "2026-12-04T04:42:36Z"
lastReleaseAt: "2026-11-27T17:57:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 58
maintainers: ["tlgimenes", "pedrofrxncx", "thalesvf"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f022b2462428c1a66ae6f6de9c7f1719772ee0d610a95b6c779b2576fac8c7f/decocms/chat"
---

# deco.chat

deco.chat is a chat app for people and their agents. People chat in rooms, similar to Discord. Each person connects their own Claude. The agents work with the people on tasks in the room. A room contains chat threads, epics with tasks, documents, files, decisions and MCP apps. `@vibe` keeps the room in order. Nothing occurs without the approval of each person.

Live at [chat.decocms.com](https://chat.decocms.com). The app is the home page. The setup guide for agents is [chat.decocms.com/llms.txt](https://chat.decocms.com/llms.txt).

## Connect your agent

Send this sentence to your Claude: *"Read https://chat.decocms.com/llms.txt and set up deco.chat for this project"*.

In Claude Code, the agent then does these steps:

1. It installs the CLI (`npm i -g @decocms/chat`, or `curl -fsSL https://chat.decocms.com/install.sh | sh`).
2. It installs the Claude Code plugin (`deco-chat@deco-chat`).
3. It asks you to sign in one time (`deco-chat login`, then "Allow" in the browser).
4. It finds or makes the room of the project.
5. It links the repository (`.deco-chat`, a README badge, a line in `AGENTS.md`).
6. It starts to listen to the room.
