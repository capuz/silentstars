---
repo: "hauntek/PlayCoverUnityDesktopMode"
name: "PlayCoverUnityDesktopMode"
description: "Reverse-engineering libUnityDesktopMode.dylib and reproducing its effect; currently implements Genshin Impact and Zenless Zone Zero"
originalDescription: "逆向分析libUnityDesktopMode.dylib并重现效果，目前实现了原神和绝区零"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hauntek/PlayCoverUnityDesktopMode"
language: "Objective-C++"
languages: ["Objective-C++"]
languagePcts: [95]
stars: 17
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-01T21:17:13Z"
lastCommitAt: "2026-12-16T16:47:56Z"
lastReleaseAt: "2026-12-11T02:48:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 46
maintainers: ["hauntek"]
openGraphImageUrl: "https://opengraph.githubassets.com/59760bdc953a2246362dcc3b6d3e8e769fb3bc132b6b2e1104cfea2d76eead6b/hauntek/PlayCoverUnityDesktopMode"
---

# UnityDesktopModeSkeleton

An il2cpp-based iOS/PlayCover desktop mode skeleton. It currently supports two games:

- **Genshin Impact**: `com.miHoYo.Yuanshen`
- **Zenless Zone Zero**: `com.miHoYo.Nap`

Tested on Genshin Impact 6.7.0 ~ 7.3.0 and Zenless Zone Zero 2.8.0 ~ 3.4.0. PC UI, keyboard and mouse input, mouse camera control, scroll wheel, pointer lock, switching back to the game window, and related features all work normally.

## Screenshots

PC-version interfaces of both games running on macOS (`M2 Max`, 3840×2160 rendering, 60 FPS):

| Genshin Impact | Zenless Zone Zero |
|---|---|
|  |  |

## In-game usage (PlayCover 4.0.0+)

Do not insert the dylib into the app manually. Instead, use the custom dylib injection in **PlayCover 4.0.0 or later**:

1. Open PlayCover and select the game to inject into;
2. Go to **Settings → Keyboard Mapping → turn off the keyboard mapping layout**;
3. Go to **Settings → Image Settings → select iOS model → iPad Pro (13-inch) (7th gen) | M4 | 8GB**;
4. Go to **Settings → Misc → Add custom dylib**;
5. Select `PlayCoverUnityDesktopMode/libUnityDesktopModeSkeleton.dylib`;
6. Launch the game.
