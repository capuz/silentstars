---
repo: "wangwanjie/GitXium"
name: "GitXium"
description: "Open-source Git client with undo: every merge, rebase, reset or AI agent's commit can be taken back. Native Rust + GPUI for macOS, Windows and Linux."
originalDescription: "Open-source Git client with undo: every merge, rebase, reset or AI agent's commit can be taken back. Native Rust + GPUI for macOS, Windows and Linux."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wangwanjie/GitXium"
homepage: "https://gitxium.vanjay.cn/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["ai-agents", "cross-platform", "desktop-app", "developer-tools", "git", "git-client", "git-gui", "gpui", "gui", "linux"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-24T06:18:51Z"
lastCommitAt: "2026-12-26T10:29:29Z"
lastReleaseAt: "2026-12-26T06:10:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["wangwanjie"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec58f64372c2ae39b7778b4e9913e6c834b734da7a61ecb14213a9161c85a451/wangwanjie/GitXium"
---

## See undo once

An agent just made a commit, then added a tag. Undo the tag, then undo the commit, and the files it changed are still there. Click redo and the commit comes back.

You can try it yourself on the [website](https://gitxium.vanjay.cn/) without downloading anything first.

## Why GitXium

| What you may have run into | How GitXium handles it |
| --- | --- |
| A rebase went wrong halfway and you had to dig through the reflog to recover | Takes a snapshot automatically before every change to the repo. Click undo in the operation log, and uncommitted files are restored too |
| An AI Agent changed a bunch of things and you don't know which to keep | Lists its commits, files and steps. You can keep just a few commits, one file, or a few lines |
| Colleagues don't know Git and can't learn the staging area or rebase | Switch to simple mode, which has only “Save version”, “Sync” and “Timeline”. You can still open the same repo in professional mode |
