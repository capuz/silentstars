---
repo: "resourcepack-ai/mcgui"
name: "mcgui"
description: "HTML and CSS pages in Minecraft, on walls and fullscreen, for vanilla clients. Works on Spigot, Paper and Folia."
readmeQualityOk: true
url: "https://github.com/resourcepack-ai/mcgui"
homepage: "https://mcgui.dev"
language: "Java"
languages: ["Java"]
languagePcts: [92]
topics: ["bukkit", "css", "folia", "gui", "html", "html-renderer", "java", "minecraft", "minecraft-plugin", "minecraft-server"]
stars: 25
forks: 10
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-11-13T12:12:50Z"
lastCommitAt: "2026-12-22T20:14:56Z"
lastReleaseAt: "2026-12-22T18:39:55Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 44
maintainers: ["stephendotgg", "joshdevous"]
openGraphImageUrl: "https://opengraph.githubassets.com/f8a453cb0be6253f9682eef99dce33f2195a5fd4d9732c74a341080d35f04ee6/resourcepack-ai/mcgui"
---

# MC GUI

Put an HTML page in `plugins/MCGUI/pages/` and it is in the game: on a wall,
or fullscreen in front of the player, who points with their mouse and clicks.
Vanilla clients, no mods: a Spigot, Paper or Folia plugin and a small resource pack it
builds and puts on a free pack host for you, nothing to open or set up. Edit the file and it updates in game within a second.

No browser runs. MC GUI has its own HTML and CSS renderer, so what works is
**static** HTML and CSS. Links, commands, hover states, scrolling, sounds and a
few form bits are made to work in game instead (below). A page can also run
JavaScript to draw on a `<canvas>`, for games ([Scripts](#scripts)).

Under the pages is a framework any plugin can draw with: full-colour pictures on
walls and in fullscreen views, with the player's mouse, clicks and keys. The
[examples](https://github.com/resourcepack-ai/mcgui/blob/HEAD/examples/) include an arcade of games and a live world map built on
it. See [For plugin developers](#for-plugin-developers).
