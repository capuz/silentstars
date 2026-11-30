---
repo: "KakaoXI/PlayroomNative"
name: "PlayroomNative"
description: "Astro's Playroom (PS5, PPSA01325) on Windows via AnyKyty: build scripts, game patches and notes. No game files included."
readmeQualityOk: true
url: "https://github.com/KakaoXI/PlayroomNative"
language: "C#"
languages: ["C#", "PowerShell"]
languagePcts: [49, 34]
stars: 14
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-11-28T14:56:14Z"
lastCommitAt: "2026-11-30T15:19:08Z"
lastReleaseAt: "2026-11-30T13:55:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 38
maintainers: ["KakaoXI"]
openGraphImageUrl: "https://opengraph.githubassets.com/ceea26798a6155ab86abb59863528eeda3e27daa42ed96573202e41478970888/KakaoXI/PlayroomNative"
---

# PlayroomNative — Astro's Playroom (PPSA01325) on Windows with AnyKyty

An unofficial Windows port of **Astro's Playroom** (PS5, 2020, title ID `PPSA01325`, version `01.905.000`), built on
your PC from your **own decrypted dump** with [AnyKyty](https://github.com/simnJS/AnyPS5/tree/AnyKyty). It comes with
a settings launcher, PC keyboard and mouse controls and DualSense support.

> **No game files are in this repository or in its releases**: no executable of the game, assets, shaders, keys,
> saves or firmware. You need your own legally obtained, decrypted dump of the game: a folder with `eboot.bin`,
> `sce_sys\` and the game data. Not affiliated with or endorsed by Sony Interactive Entertainment or Team ASOBI.

## How to play

### 1. Release package (recommended)

1. Download **`PlayroomNative-<version>-Windows-x64.zip`** from the
   [latest release](https://github.com/KakaoXI/PlayroomNative/releases/latest) and unzip it anywhere.
2. Start **`PlayroomNative.exe`**, choose the folder of your dump (**Folder...**) or its `.zar` archive (**.zar...**),
   and press **Convert**. It takes under a minute: the dump is only read, and its data is linked, not copied.
3. Press **Play**.
