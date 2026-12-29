---
repo: "cryptosecco/orca-regia-plugin"
name: "orca-regia-plugin"
description: "Regia: a read-only control room for your Orca bots — who hands work to whom, the queue, flows and agents"
readmeQualityOk: true
url: "https://github.com/cryptosecco/orca-regia-plugin"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [51, 40]
topics: ["orca-plugin"]
stars: 59
forks: 33
openIssues: 9
closedIssues: 9
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-21T19:12:03Z"
lastCommitAt: "2026-12-29T13:40:45Z"
lastReleaseAt: "2026-12-11T10:52:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 82
undervaluedScore: 33
maintainers: ["cryptosecco", "hrrym"]
openGraphImageUrl: "https://opengraph.githubassets.com/55d4e5880794dcdb9415fa1846989c75cb96a476e156e155672a91bec61f3cac/cryptosecco/orca-regia-plugin"
---

# Regia

A control room for your [Orca](https://github.com/stablyai/orca) bots, in a panel of the right sidebar. It answers four questions without opening a chat: what is waiting on you, what is in the queue, who is working on what, and how work flows between bots, workers and pull requests.

It only shows, with one exception you turn on yourself: if you pick a bot, or "the bot that asked", in the Queue's **Send choices to** menu, a click on an option of a question sends your choice to that bot (with "the bot that asked", the one whose item it is), once. With nobody picked (the default) it sends nothing, ever. It never writes to an agent or a terminal, never answers an item by itself, and never presses a permission for you. Any other click takes Orca to a chat, a terminal or a workspace; a click on a chat link opens that chat with `orca bot chats open` (see "What a click opens").

The pictures on this page are mock-ups: the panel itself, on invented bots and projects.
