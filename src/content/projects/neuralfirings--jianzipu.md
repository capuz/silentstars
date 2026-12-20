---
repo: "neuralfirings/JianZiPu"
name: "JianZiPu"
description: "A font for writing Guqin music in JianZiPu."
readmeQualityOk: true
url: "https://github.com/neuralfirings/JianZiPu"
homepage: "https://jianzipufont.com"
language: "HTML"
languages: ["HTML", "Svelte", "TypeScript"]
languagePcts: [36, 23, 23]
stars: 57
forks: 4
openIssues: 8
closedIssues: 32
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2021-11-26T23:33:26Z"
lastCommitAt: "2026-12-20T09:28:34Z"
lastReleaseAt: "2026-12-11T07:55:34Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "release_machine"]
healthScore: 94
undervaluedScore: 58
maintainers: ["neuralfirings"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b3ed9df6bf64208cf7cc4ca4e1f3aa4124c03268495b7c9fcb3024871ba3cda/neuralfirings/JianZiPu"
---

This document is about making the font: the Builder app and the engineering behind it.

For demo and info on how to use this font, please visit the [JianZiPu Font Website](https://jianzipufont.com). 

The JianZiPu font system is designed for rendering traditional Chinese guqin notation 减字谱 or JianZiPu. The font supports Chinese characters and ASCII input.

The JianZiPu font uses a glyph layering system where each musical notation character is built by combining multiple component glyphs that stack and position themselves relative to each other. So each character is made of a series of glyphs, similar to how an English word is made of a series of letters.

# The JZP Font Builder

The font is made in the **JZP Font Builder**, a web app (`app/`) served by a
small Python server. Everything you design happens there:
