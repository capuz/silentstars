---
repo: "BoazCohenJ/MntWatch"
name: "MntWatch"
description: "Hot reload for WSL 2 projects on /mnt/c: makes Linux file watchers (Vite, webpack, nodemon, fs.watch, inotify) see edits made in Windows. No polling."
readmeQualityOk: true
url: "https://github.com/BoazCohenJ/MntWatch"
homepage: "https://boazcohenj.github.io/MntWatch/"
language: "C#"
languages: ["C#"]
languagePcts: [94]
topics: ["developer-tools", "file-watcher", "hot-reload", "inotify", "nodemon", "vite", "webpack", "windows", "wsl", "wsl2"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-11-01T12:11:08Z"
lastCommitAt: "2026-12-22T12:57:52Z"
lastReleaseAt: "2026-11-25T12:02:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 83
undervaluedScore: 35
maintainers: ["BoazCohenJ"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1441781780/c6a2709f-ab73-46eb-90bb-2ba8bd3c090c"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/boazcohen"]
---

You keep a project on `C:\`, edit it in a Windows editor, and run `npm run dev` in WSL 2. You save, and nothing reloads. inotify, the Linux API every file watcher is built on, never fires for files under `/mnt/c`. It's been [microsoft/WSL#4739](https://github.com/microsoft/WSL/issues/4739) since 2019 (660+ 👍), and the usual answers are "turn on polling in every tool" or "move your code into the Linux filesystem".

MntWatch is a small Windows tray app. Point it at a project folder and Linux watchers in that folder start hearing about changes, typically within 10 to 30 ms of the save:
