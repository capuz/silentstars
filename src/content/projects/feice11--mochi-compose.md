---
repo: "feice11/mochi-compose"
name: "mochi-compose"
description: "Jetpack Compose components with iOS-style motion, G2 continuous corners and an AGSL liquid glass."
readmeQualityOk: true
url: "https://github.com/feice11/mochi-compose"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [97]
topics: ["android", "compose", "ios", "jetpack-compose", "kotlin", "ui-library", "agsl", "animation", "ios-design", "liquid-glass"]
stars: 395
forks: 36
openIssues: 4
closedIssues: 2
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-19T02:44:25Z"
lastCommitAt: "2026-12-27T07:45:00Z"
lastReleaseAt: "2026-12-24T05:22:38Z"
status: "thriving"
tags: ["funded", "release_machine"]
healthScore: 84
undervaluedScore: 24
maintainers: ["feice11", "MovTery", "xenith198"]
openGraphImageUrl: "https://opengraph.githubassets.com/55ccd4d2ef7c0a49796bc1a3c6c73ff1219ed3cc7584128e420b5a35b36aa85e/feice11/mochi-compose"
fundingLinks: ["CUSTOM:https://afdian.com/a/feice"]
---

With Mochi you mix and match how your app looks. Switch between the Mochi, Material 3, iOS and Nothing looks with one line, or change colors, lists, controls, liquid glass and top bars one by one:

```kotlin
private val MyLook = MochiLooks.Ios.customize {
    colors = MochiLookColors.Wallpaper // 从壁纸取色
    lists = MochiListStyle.Separate // 列表每行分开
    controls = M3ControlStyle // Material 3 的开关、滑块和勾选框
    glass = null // 不用液态玻璃
}
```

- **Smooth corners**: every corner has continuous curvature and stays concentric with its container, in every look.
- **Wallpaper colors**: follows the Android wallpaper by default, or uses your brand color.
- **Liquid glass (optional)**: iOS 27 style. It bends what is behind it, and nearby buttons and menus melt together.
- **No Google `material3` dependency**: Mochi draws every component itself, including the Material 3 look. [Public APIs are added, never changed](https://github.com/feice11/mochi-compose/blob/HEAD/docs/guide/api-stability.md), so upgrades do not break your code.
