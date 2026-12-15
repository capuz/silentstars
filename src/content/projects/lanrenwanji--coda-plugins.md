---
repo: "lanrenwanji/coda-plugins"
name: "coda-plugins"
description: "Coda plugin collection: a unified plugin hub plus custom plugins (car auto-play, Dynamic Island live activity, Shortcuts), bundling a lyrics enhancer and CodaTweak; dylib and appex injected into the official package"
originalDescription: "Coda 插件合集：插件收纳统一入口 + 自制插件（上车自动播放 / 灵动岛实时活动 / 快捷指令），并收录歌词增强与 CodaTweak，dylib + appex 注入官方包"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/lanrenwanji/coda-plugins"
language: "Objective-C"
languages: ["Objective-C"]
languagePcts: [72]
topics: ["app-intents", "dylib", "ios", "live-activity", "music", "tweak"]
stars: 32
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-13T06:31:10Z"
lastCommitAt: "2026-12-15T09:58:25Z"
lastReleaseAt: "2026-12-13T23:49:12Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 41
maintainers: ["lanrenwanji", "lanren"]
openGraphImageUrl: "https://opengraph.githubassets.com/43bfaf5655a09102f5066dc8b16c68eb97562ab323b37e55cc296f48f07bfc68/lanrenwanji/coda-plugins"
---

# Coda Plugin Collection

Adds a plugin hub entry to [Coda](https://github.com/Wow-CaiCai/Coda) (a native iOS / iPadOS music client), and bundles car auto-play, Dynamic Island live activities, six Shortcuts, and several community plugins into one package. Plugins are injected as `dylib` (plus a WidgetKit `appex`). The official app's source structure is not modified, and the package is not published to the App Store.

## Current Release

The `plugins-0.1.8beta1` release on Releases includes two ipa files:

| File | Base app | Build number | Shortcuts | Approach |
| --- | --- | --- | --- | --- |
| `Coda-0.1.7-Shortcuts-v56.ipa` | Official 0.1.7 source | 108 | All six | Compiled from source, then injected. Recommended for daily use |
| `Coda-0.1.8-beta1-Plugins.ipa` | Official 0.1.8-beta1 ipa | 109 | None | The official 0.1.8 source is not public, so only binary injection is possible |

Neither package is signed. Re-sign them with TrollStore / AltStore / SideStore / Sideloadly to install. When re-signing, keep the extensions in `PlugIns/`; don't drop the appex.
