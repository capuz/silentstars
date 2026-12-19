---
repo: "DevTheCoder-py/notproton-discord-rpc-plugin"
name: "notproton-discord-rpc-plugin"
description: "Discord Rich Presence bridge and auto-presence plugin for NotProton 1.3+ on macOS."
readmeQualityOk: true
url: "https://github.com/DevTheCoder-py/notproton-discord-rpc-plugin"
language: "C"
languages: ["C", "Python", "Swift"]
languagePcts: [41, 28, 22]
stars: 7
forks: 1
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 9
createdAt: "2026-11-24T16:27:11Z"
lastCommitAt: "2026-12-19T09:30:35Z"
lastReleaseAt: "2026-12-19T08:25:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 54
maintainers: ["DevTheCoder-py", "ShiriNmi1520"]
openGraphImageUrl: "https://opengraph.githubassets.com/f385a898e6a9a24166a8d569c4722400d651a3fc91f6ff631e6cf705b716aee5/DevTheCoder-py/notproton-discord-rpc-plugin"
---

# notproton-discord-rpc-plugin

Bridges Discord game presence from Wine to the macOS Discord client on NotProton v1.3+, with fallback presence for games that don't support native RPC. One build covers Rosetta 2 and FEX/ARM64, no separate helper session, and any client exposing a Discord IPC socket works (tested: Sunbird, Discord Phoenix). A small GUI writes the config but is optional(simple key text-based editing is supported); the plugin alone is about 330 KB.

> `small_image`/badge and `subtitle` can be configured or omitted. Cover art sizes can also be changed. (E.g instead of a clipped box art use the title logo which fits cleanly into discord rpc.) Though I prefer the look of cover art for most games so that's why its the default.

> This is fallback preview, games with native discord SDK integration will use pipe bridge as normal(identical to native) when set to auto(or native only if you only want that)
