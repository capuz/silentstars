---
repo: "albireox/boson"
name: "boson"
description: "SDSS observer graphical interface"
readmeQualityOk: true
url: "https://github.com/albireox/boson"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
topics: ["react", "typescript", "material-ui", "sdss", "gui", "reactjs", "tauri-v2"]
stars: 5
forks: 3
openIssues: 21
closedIssues: 21
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2020-12-22T06:06:13Z"
lastCommitAt: "2026-12-29T17:47:31Z"
lastReleaseAt: "2022-01-18T21:56:55Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 89
undervaluedScore: 79
maintainers: ["albireox"]
openGraphImageUrl: "https://opengraph.githubassets.com/bed6ea47b3e76e97f9f996bfd97853e99758568d8b9c92637d8cc1d319c14255/albireox/boson"
---

# boson

`boson` is a graphical user interface for SDSS observers, meant to replace [STUI](https://github.com/ApachePointObservatory/stui). It connects to the RabbitMQ exchange used by the [CLU](https://github.com/sdss/clu) actors or to the [Tron](https://github.com/sdss/tron) hub, and is available for macOS and Linux.

This is a prototype of the next version, which does not use Electron. It includes all the windows of [0.7.0](https://github.com/albireox/boson/releases/tag/v0.7.0).

## Usage

When it starts, `boson` connects with the last profile used. The first time it is the one for APO, and `boson` asks for the user and password. To use a different one select its profile in the main window, which can be changed while `boson` is not connected, or in the login dialog, if the user or password are not valid. The saved password of the profile is tried first. The profiles are in the preferences, where they can be added or edited, and _Use_ connects with one of them at any time. The passwords are stored in the system keychain.
