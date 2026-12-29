---
repo: "adiirfan/anima-android"
name: "anima-android"
description: "Android app that draws pictures (Anima, FLUX.2 klein, Qwen-Image) and chats (Ling) entirely on the Snapdragon 8 Elite neural unit"
readmeQualityOk: true
url: "https://github.com/adiirfan/anima-android"
language: "Kotlin"
languages: ["Kotlin", "C++"]
languagePcts: [64, 29]
stars: 8
forks: 3
openIssues: 6
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-09T02:09:40Z"
lastCommitAt: "2026-12-29T22:45:04Z"
lastReleaseAt: "2026-11-18T02:51:21Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 65
undervaluedScore: 55
maintainers: ["adiirfan"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ed0861b468807568d5d1213d4664785b8c938990ecc3a718d4cc8ef331546d8/adiirfan/anima-android"
---

# Anima

An offline **Android** and **iOS** app that draws pictures and short clips, and chats, entirely on the phone.
The internet is only used to download models and (on Android) app updates.

- **Android:** Runs on the **Snapdragon 8 Elite** (HTP v79) and **Snapdragon 8 Elite Gen 5** (HTP v81) neural unit
  (Qualcomm QNN / HTP), with graphics-chip fallbacks for Snapdragon 8 Gen 2/3 and any other 64-bit Arm phone running
  Android 9+.
- **iOS:** Native SwiftUI app (iOS 18+, iPhone & iPad) powered by **Apple Metal** (with Metal 4 Neural Accelerators on
  supported chips) plus optional **Apple Neural Engine (`w8`)** add-ons for Anima and FLUX.2 [klein] 4B.
