---
repo: "Re-fanren/band-remote"
name: "band-remote"
description: "Xiaomi Band 9 → Android remote control (Vela quick app + Xiaomi Interconnect) | Control an Android phone with a Xiaomi Band"
originalDescription: "Xiaomi Band 9 → Android remote control (Vela quick app + Xiaomi Interconnect)｜用小米手环遥控安卓手机"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Re-fanren/band-remote"
language: "Kotlin"
languages: ["Kotlin", "JavaScript"]
languagePcts: [76, 24]
topics: ["accessibility-service", "android", "kotlin", "mi-band", "quickapp", "remote-control", "smart-band", "wearable", "xiaomi", "xiaomi-vela"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-10-20T09:24:51Z"
lastCommitAt: "2026-12-27T07:45:39Z"
lastReleaseAt: "2026-11-10T07:39:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 35
maintainers: ["Re-fanren"]
openGraphImageUrl: "https://opengraph.githubassets.com/6674e8ee0d131cc6b799eed030433fc9b30194bab2aa52b765f54b103c24bcb7/Re-fanren/band-remote"
discussionCount: 0
---

# Wrist Control · band-remote

Use a **Xiaomi Smart Band 9** as a remote control for system-level operations on an **Android phone**: swipe up, back, home, recents, lock screen, volume, and a virtual mouse pointer.

Two-part implementation:

- **Band side**: Xiaomi Vela JS quick app (rpk), responsible for gesture recognition and command dispatch
- **Phone side**: Kotlin + AccessibilityService, responsible for receiving frames and executing `dispatchGesture()`

---

## English Summary

**band-remote** turns a Xiaomi Smart Band 9 into a remote control for an Android phone — swipe gestures, back, home, recents, lock screen, volume, and a virtual mouse cursor. Two ends, one channel:

| Piece | What it is | Source |
|---|---|---|
| Band side | Xiaomi Vela JS quick app → `.rpk` | `band-quickapp/` |
| Phone side | Kotlin `AccessibilityService` → `.apk`; gestures run through `dispatchGesture()` | `android-app/` |
| Transport | Xiaomi Interconnect (`system.interconnect`), UTF-8 line protocol `BR1\|<CMD>\|<SEQ>\|<ARG>\n` | `docs/PROTOCOL.md` |
