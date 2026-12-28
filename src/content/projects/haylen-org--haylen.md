---
repo: "haylen-org/haylen"
name: "haylen"
description: "The engine for games, multimedia apps and applications, with a fast C++20 core, a complete Lua API and one app package for every platform."
readmeQualityOk: true
url: "https://github.com/haylen-org/haylen"
language: "C++"
languages: ["C++"]
languagePcts: [86]
topics: ["application", "engine", "game", "multimedia", "haylen"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-09-28T10:26:10Z"
lastCommitAt: "2026-12-28T14:41:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 50
maintainers: ["paulocoutinhox"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1392416388/5d0eb182-5259-45b9-a0f3-43f8037b1315"
fundingLinks: ["GITHUB:https://github.com/paulocoutinhox", "KO_FI:https://ko-fi.com/paulocoutinho"]
discussionCount: 0
---

The engine for games, multimedia apps and applications, with a fast C++20 core, a complete Lua API and one app for every platform.

## What Haylen is

Haylen is an engine for games, multimedia apps and applications. It draws in 2D and in 3D. The two live side by side, so one app can mix them, and neither depends on the other.

You write apps in Lua. The core of the engine is C++20, and its whole API reaches Lua through the [Varn](https://github.com/varn-org/varn) runtime. Everything that Lua does is open to C++ too, so an app can also be written in C++ alone.

An app is a folder. It holds `haylen.json`, its Lua modules under `source/` and its assets under `content/`. The same folder runs on every platform. Haylen makes the native project of each platform from `haylen.json` when it builds, so you keep only your own code, assets and settings.

The engine compiles once for each target, into an SDK. Every app of the machine links that SDK, so building an app never compiles the engine.
