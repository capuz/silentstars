---
repo: "mattbirchler/workbench"
name: "workbench"
description: "A lean Mac terminal for working across many projects with Claude Code"
readmeQualityOk: true
url: "https://github.com/mattbirchler/workbench"
homepage: "https://workbenchapp.dev"
language: "Swift"
languages: ["Swift"]
languagePcts: [95]
stars: 12
forks: 3
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-11-25T02:35:12Z"
lastCommitAt: "2026-11-28T12:06:30Z"
lastReleaseAt: "2026-11-27T15:21:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 56
maintainers: ["mattbirchler", "setu4993"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ce5561cd4671aaadb86b8815c002976845cad0c0271c058c49c73e3c19b17ad/mattbirchler/workbench"
---

# Workbench

Workbench is a lean Mac terminal I made for working across a bunch of projects
with Claude Code at once. Pick a project in the sidebar and you get terminals
that open in its folder, plus a panel on the right that shows what's changing
in git. OpenAI's Codex works in Workbench too (it's in beta).

The terminals are [libghostty](https://github.com/ghostty-org/ghostty), so
Workbench picks up your existing Ghostty config: font, theme, keybindings, all
of it.

If you just want to use the app, grab it from
[workbenchapp.dev](https://workbenchapp.dev). The rest of this README covers
building it yourself and a few features that are easier to explain in text.

## Building

```sh
make ghostty   # once: downloads Zig, builds libghostty into vendor/
make build     # builds Workbench.app into build/
make run       # builds and launches
```

Requires Xcode 27 and xcodegen (`brew install xcodegen`).

To sign with your own Apple developer team, copy
`Config/Local.xcconfig.example` to `Config/Local.xcconfig` and fill it in.
That file is gitignored. With no team, the Mac app is signed to run on your
Mac only. The iPhone app needs a team and a bundle id prefix of your own.
