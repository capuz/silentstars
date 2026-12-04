---
repo: "26zl/tv-tweak"
name: "tv-tweak"
description: "Debloat and tune Android TV devices (Fire TV Stick, Google TV) over ADB — no root, reversible, DRM-safe"
readmeQualityOk: true
url: "https://github.com/26zl/tv-tweak"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["adb", "android-tv", "debloat", "fire-tv", "fireos", "privacy", "shell", "security", "google-tv", "mediatek"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-01T08:11:30Z"
lastCommitAt: "2026-12-04T19:58:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 19
maintainers: ["26zl", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7376ea6dc3b4ff13259b694188b758f79da3cd656dfc6fae0ec1deaf7cfdb0d9/26zl/tv-tweak"
---

# TV Tweak

Debloat and tune Fire TV and Google TV devices over ADB, without root. `restore` undoes what the
tool changed, and the packages that playback and DRM depend on are never touched. One generic POSIX
`sh` script; everything that depends on the device lives in a profile directory under `devices/`.

| Profile | Device | Verified on |
| --- | --- | --- |
| [`firetv-stick-4k-max-2023`](https://github.com/26zl/tv-tweak/blob/HEAD/devices/firetv-stick-4k-max-2023/README.md) | Amazon Fire TV Stick 4K Max (`karat` / `AFTKRT`) | Fire OS 8.1.8.0 |
| [`sharp-4k-googletv`](https://github.com/26zl/tv-tweak/blob/HEAD/devices/sharp-4k-googletv/README.md) | Sharp 4K UHDTV (MediaTek MT9676 / `maniatika`) | Google TV, Android 14 |

Every package list was taken from `pm list packages` on the device it names. Generic Android TV
lists are how Widevine gets broken: `com.amazon.firebat` looks like a service worth killing and is
the Prime Video app; `com.mediatek.tv.oneworld.tvcenter` looks like bloat and is the HDMI input
switcher. The logic is `pm disable-user` in a loop — the value is the curated list.
