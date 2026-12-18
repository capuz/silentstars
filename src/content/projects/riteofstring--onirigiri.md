---
repo: "riteofstring/onirigiri"
name: "onirigiri"
description: "A niri-like spatial window system for React."
readmeQualityOk: true
url: "https://github.com/riteofstring/onirigiri"
homepage: "https://onirigiri.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-02T04:12:02Z"
lastCommitAt: "2026-12-18T22:18:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 50
maintainers: ["JeffMusgrave", "KevinMusgrave"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ef81a925ee99635007d7d4f814f7bfe1daaeacd02f7a010adc5073a0b437602/riteofstring/onirigiri"
---

Onirigiri is a React window system for spatially arranged panes. You supply pane
content; Onirigiri supplies tiled columns and rows, keyboard navigation and
rearrangement, a zoomable overview, resizing, maximization, a compact mobile
pager and serializable layouts. Like the [niri](https://github.com/YaLTeR/niri) window
manager, it lays panes out on a canvas that scrolls instead of squeezing them into one screen.

Onirigiri is in **beta**. The API is settling; see [Known issues](#known-issues).

## Browser support

| Capability                                             | Requirement                                                                                        |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Workspace, navigation, overview, native content        | Current Chrome and Edge; Firefox and Safari pass smoke checks only                                 |
| Retained pane pictures and HTML-in-Canvas presentation | `panePictures`, plus Chrome with WebGPU and HTML-in-Canvas (`chrome://flags/#canvas-draw-element`) |
