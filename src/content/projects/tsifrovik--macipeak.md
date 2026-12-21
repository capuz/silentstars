---
repo: "TsiFroviK/MaciPEAK"
name: "MaciPEAK"
description: "Build a native macOS port from your Windows Steam copy of PEAK. Includes a graphical builder for Apple silicon and Intel."
readmeQualityOk: true
url: "https://github.com/TsiFroviK/MaciPEAK"
language: "Python"
languages: ["Python", "Objective-C"]
languagePcts: [50, 27]
stars: 15
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-11-25T06:22:28Z"
lastCommitAt: "2026-12-21T14:35:42Z"
lastReleaseAt: "2026-11-25T19:10:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 29
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/7b5fe72ef859ab04370b5d7df1b481b7b7b40a70934781b131978ac3e5af1eb2/TsiFroviK/MaciPEAK"
---

# MaciPEAK

[Инструкция на русском](https://github.com/TsiFroviK/MaciPEAK/blob/HEAD/README.ru.md)

Build a native macOS `PEAK.app` from your own Windows Steam installation of **PEAK 3.2.0, BuildID 27441198**. The builder supports Apple silicon and Intel. This is an unofficial community project.

## Performance

| Mac | CrossOver | MaciPEAK |
| --- | ---: | ---: |
| MacBook Air M1 | ~40 FPS | ~52 FPS |

Approximate frame rates measured in the airport scene in PEAK 3.1.0.

| Setting | Value |
| --- | --- |
| Window mode | Windowed |
| Resolution | 1440 × 900 |
| Max FPS | 400 |
| VSync | Off |
| Render scale | Medium |
| Shadow distance | Medium |
| Texture quality | Highest |
| World quality | Medium |
| Ambient occlusion | On |

*MaciPEAK Airport on M1*

## Get the Windows game files on a Mac

If you have PEAK 3.2.0 (BuildID 27441198) installed on Windows, copy the complete `steamapps/common/PEAK` folder to your Mac or an external drive. If `version.txt` still starts with `3.1.0`, verify the game files in Steam and let the update finish before copying. You can also download the same Windows build directly through Steam on macOS.
