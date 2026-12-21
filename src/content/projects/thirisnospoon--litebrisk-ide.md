---
repo: "thirisnospoon/litebrisk-ide"
name: "litebrisk-ide"
description: "Litebrisk IDE: a lightweight, open-source PyCharm alternative. Native Python IDE written in Rust: fast startup, low RAM, PyCharm keymap, debugger and refactoring. Windows, early development."
readmeQualityOk: true
url: "https://github.com/thirisnospoon/litebrisk-ide"
homepage: "https://litebrisk.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["editor", "gpui", "ide", "pycharm", "python", "rust", "windows", "code-editor", "debugger", "developer-tools"]
stars: 13
forks: 2
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-16T15:45:01Z"
lastCommitAt: "2026-12-21T14:40:32Z"
lastReleaseAt: "2026-12-01T17:51:58Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 54
maintainers: ["thirisnospoon"]
openGraphImageUrl: "https://opengraph.githubassets.com/609fddf02065bdd4af7cb5c0e491a3c1684d136616632c625f3d1f01973be2db/thirisnospoon/litebrisk-ide"
fundingLinks: ["CUSTOM:https://send.monobank.ua/jar/9awV7RDgFa"]
---

A fast, native Python IDE written in Rust, for developers who like the PyCharm workflow
  but not the sound of their laptop fan.

  · <a href="https://litebrisk.com/">Website</a>
  · <a href="docs/features.md">Features</a>
  · <a href="#frequently-asked-questions">FAQ</a>
  · <a href="docs/building.md">Build from source</a>
  · <a href="#support-the-project">Support</a>

Litebrisk IDE is a free, open-source Python IDE. It keeps PyCharm's window layout, default
keymap and action names, so your habits carry over, and it is written from scratch
in Rust on [GPUI](https://www.gpui.rs/), the GPU-rendered UI framework behind the Zed
editor. The IDE is a single 25 MB executable, opens a project in under half a second,
and the IDE process itself uses about 70 MB of memory while idle (the language servers run as
separate processes; [details](#performance-and-memory-usage)). Probably less than the
browser tab you are reading this in.

Litebrisk IDE is an independent project, not affiliated with or endorsed by JetBrains
([details](#independence-and-trademarks)).
