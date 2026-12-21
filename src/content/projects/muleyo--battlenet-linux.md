---
repo: "muleyo/battlenet-linux"
name: "battlenet-linux"
description: "Native Battle.net Client for Linux"
readmeQualityOk: true
url: "https://github.com/muleyo/battlenet-linux"
homepage: "https://muleyo.github.io/battlenet-linux/"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 8
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-18T22:22:13Z"
lastCommitAt: "2026-12-21T11:06:30Z"
lastReleaseAt: "2026-12-20T02:10:00Z"
status: "thriving"
tags: ["funded", "release_machine"]
healthScore: 100
undervaluedScore: 65
maintainers: ["muleyo", "cont1nuity", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9132e0cdc07739447e7503c6100cf53d1b073def1a7ffa6a6773d39b55b9810/muleyo/battlenet-linux"
fundingLinks: ["GITHUB:https://github.com/muleyo"]
---

# Battle.net Linux Client

**An unofficial Battle.net launcher for Linux, written in Rust.**<br>
Install, update and start Blizzard games through Proton, with friends, chat, shop and news in one window.

---

## What it is

The official Battle.net app does not run well under Wine, and the Agent it depends on is the part that breaks most
often. This project does not use either of them. It talks to Blizzard's patch servers and the Battle.net services
directly, the way the official client does, and starts the games with [Proton](https://github.com/ValveSoftware/Proton).

It has a graphical launcher that looks and behaves like the official one, and a command line tool for everything the
launcher does.
