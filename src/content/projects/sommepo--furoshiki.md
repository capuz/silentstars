---
repo: "sommepo/furoshiki"
name: "furoshiki"
description: "A game platform for Android, Linux and Windows with text hooking overlays built in to the games themselves."
readmeQualityOk: true
url: "https://github.com/sommepo/furoshiki"
language: "C++"
languages: ["C++", "C"]
languagePcts: [63, 25]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-03T03:47:42Z"
lastCommitAt: "2026-12-12T18:41:54Z"
lastReleaseAt: "2026-11-19T17:20:58Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 69
undervaluedScore: 45
maintainers: ["sommepo"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a6681153c3956c26f7b795178a6c7dddccd308eae2335eb7d1daefddcd0febf/sommepo/furoshiki"
---

Point at, tap, or step through exact in-game text with a controller, look up words on screen, and send cards straight to Anki.</p>

## Scoop (Windows)

Furoshiki has its own [Scoop](https://scoop.sh) bucket. Adding a bucket needs Git, so install it first if Scoop does not have it yet:

```powershell
scoop install git
scoop bucket add furoshiki https://github.com/sommepo/scoop-furoshiki
scoop install furoshiki/furoshiki
```

To update to a new release:

```powershell
scoop update furoshiki
```

Settings, dictionaries and saves are kept outside Scoop's folder, so updating keeps them.

## Game scripts

Furoshiki reads exact Japanese text and character positions straight from emulator RAM using lightweight Lua **game scripts** ([sommepo/furoshiki-scripts](https://github.com/sommepo/furoshiki-scripts)). Seven emulator cores on Android (PlayStation, PS2, PSP, Dreamcast, 3DS, PS Vita, DS) and six on Windows and Linux are built into one app alongside local Yomitan dictionaries, VNDB character name cards, and one-press Anki sentence mining (word, sentence, screenshot, and line audio).
