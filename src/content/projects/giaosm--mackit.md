---
repo: "Giaosm/MacKit"
name: "MacKit"
description: "Personal macOS utility toolkit"
originalDescription: "macOS自用工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Giaosm/MacKit"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [86]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-16T14:36:05Z"
lastCommitAt: "2026-12-28T13:53:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 45
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/6ced9224572339e4076f81586eca657633b08efae01fd38b8a3d5357d23f6436/Giaosm/MacKit"
---

# MacKit

A daily maintenance toolbox for macOS: a local Node service plus a native web interface. With a few mouse clicks you can manage the Rime input method, remove quarantine from apps, and run LibreTV.

- **Zero dependencies**: uses only Node built-in modules; no `npm install` needed
- **Runs locally**: MacKit itself only listens on `127.0.0.1`, and its interface does not load any CDN or external resources
- **Data stays local**: runtime data is kept in `~/.mackit/`; Rime multi-device sync is handled by the user's own cloud drive client syncing the local directory
- **Self-updating**: supports `git pull --ff-only`, and does not overwrite or stash local uncommitted changes
