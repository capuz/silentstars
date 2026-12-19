---
repo: "nulltask/be-music"
name: "be-music"
description: "Open-source BMS and bmson players, tools, and online services, built in TypeScript."
readmeQualityOk: true
url: "https://github.com/nulltask/be-music"
homepage: "https://be-music.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["bms", "bmson"]
stars: 15
forks: 1
openIssues: 41
closedIssues: 314
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-28T13:27:33Z"
lastCommitAt: "2026-12-19T09:28:55Z"
lastReleaseAt: "2026-05-11T08:48:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 61
maintainers: ["nulltask"]
openGraphImageUrl: "https://opengraph.githubassets.com/94e47bc54ea698a115b01edb037c0e946bab1158eb18970ae0e8f8fc39a0ebf6/nulltask/be-music"
---

[Japanese version](https://github.com/nulltask/be-music/blob/HEAD/README.ja.md)

# Be-Music

Be-Music is an open-source toolkit for BMS and bmson charts. It includes browser and terminal players, online scoreboards, and reusable TypeScript packages for chart processing, gameplay, skins, and UI.

## Features

### Runs anywhere

- Plays in the browser (WebGPU / WebGL, installable as a PWA), with touch play and portrait layouts.
- A terminal player (TUI, also as a single executable) draws BGA images, videos, loading screens and banners with the kitty graphics protocol, and reads left and right Shift separately with the kitty keyboard protocol.
- An embeddable preview / play view fills a window of any aspect ratio.

### One engine, several rule sets

- LR2, beatoraja and That-Which-Must-Not-Be-Named judgment, gauges and scoring, switchable on one engine.
- The play options of all three in one place; options that only transform the chart or the view work under every rule set.
- Seek to any point during AUTO, replay or manual play, and two-player modes (BATTLE / COUPLE / 2P PLAY).
