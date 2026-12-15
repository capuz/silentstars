---
repo: "minigame-labs/migo-web-adapter"
name: "migo-web-adapter"
description: "Browser-style globals over the migo runtime's migo.* (BOM/DOM, fetch, Worker, FontFace, AudioWorklet, crypto): Pixi, Phaser, three.js, Babylon.js, PlayCanvas, Egret and Godot 4 web exports run unmodified."
readmeQualityOk: true
url: "https://github.com/minigame-labs/migo-web-adapter"
homepage: "https://minigame-labs.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["adapter", "canvas2d", "game-runtime", "html5-games", "minigame", "webgl"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 9
recentReleases: 0
createdAt: "2026-08-16T10:11:45Z"
lastCommitAt: "2026-12-15T16:57:13Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 44
maintainers: ["jmcgill-d", "genecinnell", "HummelFig"]
openGraphImageUrl: "https://opengraph.githubassets.com/1483357d9f07ddfec1057ff5fc20937bb886670111ee807586f10bf6d6d3a485/minigame-labs/migo-web-adapter"
---

# migo-web-adapter

[English](https://github.com/minigame-labs/migo-web-adapter/blob/HEAD/README.md) | [中文](https://github.com/minigame-labs/migo-web-adapter/blob/HEAD/README.zh-CN.md)

A browser-style BOM/DOM adapter layered on top of the [migo](https://github.com/minigame-labs/migo-runtime) mini-game runtime. Lets games written for browser-like environments run on migo, by mapping `window.*`, `document.*`, `Image`, `XMLHttpRequest`, etc. onto the corresponding `migo.*` APIs.

The migo runtime intentionally ships **no BOM/DOM** — it offers only `migo.*` plus standard JavaScript. Browser-style globals are this adapter's job. If your content is wx-shaped instead (calls `wx.*` directly), see [`migo-wx-adapter`](https://github.com/minigame-labs/migo-wx-adapter) — the two compose freely, since they touch disjoint globals.
