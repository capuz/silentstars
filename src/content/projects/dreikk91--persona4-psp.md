---
repo: "dreikk91/persona4-psp"
name: "persona4-psp"
description: "Experimental Persona 4 native PSP port with source-build instructions and a Windows resource preparation tool"
readmeQualityOk: true
url: "https://github.com/dreikk91/persona4-psp"
language: "C"
languages: ["C", "Python"]
languagePcts: [69, 30]
topics: ["homebrew", "persona4", "psp", "reverse-engineering", "persona-4"]
stars: 70
forks: 2
openIssues: 34
closedIssues: 32
watchers: 9
contributors: 3
recentReleases: 10
createdAt: "2026-11-08T17:40:51Z"
lastCommitAt: "2026-12-15T10:02:29Z"
lastReleaseAt: "2026-11-24T07:39:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 23
maintainers: ["dreikk91"]
openGraphImageUrl: "https://opengraph.githubassets.com/6848a2b1cc6d6943e15f5f52cb17f09b99c7022a6f30d4d6919dcdc319f49ed8/dreikk91/persona4-psp"
---

# Persona 4 for PSP

An experimental native PSP port of **Shin Megami Tensei: Persona 4** (PlayStation 2, USA, `SLUS_217.82`). The port combines recovered C, locally translated retail routines and PSP implementations of graphics, input, files, saves, audio and movie playback.

You must supply your own legally obtained USA disc image. Game executables, archives, music, voices, movies and generated game data are not included in the source repository.

## Windows preparation tool

Use the **source-build** preparation package: extract the entire archive, run `Prepare P4.exe`, select your USA or supported USA UNDUB ISO and an output folder, then copy the resulting `P4` folder to `PSP/GAME/` on your memory card. The utility downloads the PSP compiler on the first build; no separate Python or PSPDEV setup is needed. See [the preparation guide](https://github.com/dreikk91/persona4-psp/blob/HEAD/docs/prepare_game.md) for building the package and using it.
