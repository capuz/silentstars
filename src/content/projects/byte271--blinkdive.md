---
repo: "byte271/BlinkDive"
name: "BlinkDive"
description: "A native macOS menu bar agent for typed and spoken commands. Preview clicks, run sequences and verify results in the front window."
readmeQualityOk: true
url: "https://github.com/byte271/BlinkDive"
language: "Swift"
languages: ["Swift", "C#"]
languagePcts: [61, 37]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-15T00:47:26Z"
lastCommitAt: "2026-12-15T15:07:23Z"
lastReleaseAt: "2026-12-15T01:09:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 54
maintainers: ["byte271"]
openGraphImageUrl: "https://opengraph.githubassets.com/1feae5f8ab9a2ca3183b6bf2bfd840755c7c531ac42211232d2a9d9c0fba3b06/byte271/BlinkDive"
---

Speak or type in English. Review the highlighted target and confirm.

  &thinsp; <a href="https://linux.do/"><img src="https://raw.githubusercontent.com/byte271/BlinkDive/HEAD/docs/media/linux-do.svg" align="absmiddle" width="90" height="32" alt="LINUX DO community"></a>

**BlinkDive** runs in the macOS menu bar or the Windows system tray. It reads the front window and recognizes missing labels on device. Direct commands work offline. Connect a model for planning, questions and spoken replies.

On Windows 10 (2004+) and Windows 11 x64, the [Windows preview](https://github.com/byte271/BlinkDive/blob/HEAD/Windows/README.md) uses your local Codex CLI login for optional model features. It also accepts questions and desktop requests from a paired iPhone. The instructions below cover macOS 14 and later.

## Get started

Download the [Apple silicon preview](https://github.com/byte271/BlinkDive/releases/tag/v0.4.2), unzip it and move BlinkDive to Applications. This preview is ad hoc signed and has no Apple notarization. If macOS blocks it, [build locally](#build-from-source).
