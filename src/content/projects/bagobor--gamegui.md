---
repo: "bagobor/gamegui"
name: "gamegui"
description: "Retained-mode game GUI library in C++17: XML layouts, Luau scripting, OpenGL 3.3 renderer"
readmeQualityOk: true
url: "https://github.com/bagobor/gamegui"
homepage: "https://github.com/bagobor/gamegui"
language: "C++"
languages: ["C++"]
languagePcts: [85]
topics: ["cmake", "cpp", "cpp17", "cross-platform", "freetype", "game-development", "game-gui", "gamedev", "gui", "hidpi"]
stars: 19
forks: 15
openIssues: 5
closedIssues: 0
watchers: 5
contributors: 1
recentReleases: 0
createdAt: "2013-05-22T13:44:25Z"
lastCommitAt: "2026-11-30T19:31:56Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 80
undervaluedScore: 37
maintainers: ["bagobor"]
openGraphImageUrl: "https://opengraph.githubassets.com/e38bd36404a9bb539042fc44034112759b562805c8dfb9f95f74c04047816816/bagobor/gamegui"
---

# gamegui

A retained-mode GUI library for games, written in C++17. Layouts are described in XML, behaviour is
scripted in [Luau](https://luau.org), and the result is drawn with an OpenGL 3.3 core renderer. The
design takes after the World of Warcraft interface: windows declare their look and their event
handlers in markup, and small scripts glue them together.

## Features

- **Widgets:** labels, buttons and image buttons, check boxes, edit boxes (plain, numeric, password),
  key binders, combo boxes, sliders, progress and image bars, scroll bars, scroll panes, image boxes,
  list boxes, categorized lists, markup text with colours, inline images, links and tooltips, frame
  windows that drag and resize, panels, tooltips and context menus.
- **XML layouts** with templates: a window can inherit its look from a base file
  (`file="base\button.xml"`) and override only what differs. Windows align and stick to their
  parent's edges when it resizes.
- **Luau scripting** through [LuaBridge3](https://github.com/kunitoki/LuaBridge3). Handlers are
  compiled to bytecode once and cached.
- **Skinning** with imagesets (texture atlases) and nine-slice frame imagery.
