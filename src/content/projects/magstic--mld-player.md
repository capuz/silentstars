---
repo: "Magstic/MLD_Player"
name: "MLD_Player"
description: "MLD (MFi) player (JavaSE/J2ME/Android)"
readmeQualityOk: true
url: "https://github.com/Magstic/MLD_Player"
language: "Java"
languages: ["Java"]
languagePcts: [97]
stars: 10
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-04-02T13:58:59Z"
lastCommitAt: "2026-12-01T10:15:14Z"
lastReleaseAt: "2026-09-21T13:16:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 63
undervaluedScore: 38
maintainers: ["Magstic"]
openGraphImageUrl: "https://opengraph.githubassets.com/bdcadfc5d48205747745019d718cc7ad667d6957298db76393307bcc1a46d394/Magstic/MLD_Player"
---

# MLD (MFi) Player

MLD Player, plays MLD(MFi) melody via MIDI stream. 

---

## Overview

MLD (MFi) is NTT Docomo's ringtone format.

MLD Player uses MIDI to play MLD melodies. Its final sound depends on the General MIDI sound set or SoundFont provided by the host environment.

MFi2MIDI conversion is inherently **lossy**. As a result, this project does not attempt to emulate the original sound chips used by mobile phones.

However, the wide range of available SF2 SoundFonts can still provide many different ways to render and enjoy MFi music.

## MFi Support

| MFi | Support |
|---|---|
| MFi 1 | `██████████` ~99% |
| MFi 2 | `██████████` ~99% |
| MFi 3 | `█████████▊` ~98% |
| MFi 4 | `█████████▊` ~97% |
| MFi 5 | `█████████▌` ~95% |

## Play

Java 8, and Double-click the JAR!

### CLI

```
java -jar mld-player.jar <file.mld>
java -jar mld-player.jar <file.mld> --output <dir>       AUTO export to <dir>/MFiExport
java -jar mld-player.jar <file.mld> --loop [n|infinite]  repeat the completed track
```
