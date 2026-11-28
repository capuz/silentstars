---
repo: "ChunchunOwO/ShinawaseLoader"
name: "ShinawaseLoader"
description: "An External Mod Loader designed for ECHOSteam"
originalDescription: "An External Mod Loader designed for ECHOSteam"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ChunchunOwO/ShinawaseLoader"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
stars: 22
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 10
recentReleases: 1
createdAt: "2026-08-18T11:05:19Z"
lastCommitAt: "2026-11-28T12:07:15Z"
lastReleaseAt: "2026-10-26T10:50:44Z"
status: "thriving"
tags: []
healthScore: 87
undervaluedScore: 42
maintainers: ["ChunchunOwO", "Tkingxiao", "p0rt39"]
openGraphImageUrl: "https://opengraph.githubassets.com/f66ce1b5260216385d5b375eb7b9a6721a17d289703eb9c015cb9e6ea9eb3329/ChunchunOwO/ShinawaseLoader"
---

# ShinawaseLoader

**Community external ModLoader for ECHO Steam**

*Community external ModLoader for ECHO Steam — local CDP injection, no built-in plugin VM.*

[GitHub](https://github.com/ChunchunOwO/ShinawaseLoader) · branch `main` · Windows, macOS and Linux

ShinawaseLoader is a community external ModLoader for ECHO Steam (currently aligned with echo-steam **26.10.26**, Electron 43.8.1). **It does not use ECHO's built-in plugin VM.** By default it starts ECHO with a local CDP port and injects enabled Mods into the main window's renderer process. HTML, CSS, JavaScript, WASM, sidebar pages and `window.echo` are all available, and Steam's `ECHO.exe` / `ECHO.app` / `app.asar` are not modified. After a Steam update, the isolated runtime (`modded-runtime`) is automatically synced to the new asar and executable. The userData paths are `%APPDATA%\ECHO Steam` on Windows, `~/Library/Application Support/ECHO Steam` on macOS, and `~/.config/ECHO Steam` on Linux (can be overridden with `ECHO_USER_DATA_PATH_OVERRIDE`).
