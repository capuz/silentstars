---
repo: "xwxYa/moran-swipe"
name: "moran-swipe"
description: "On-device swipe input system for Moran (魔然) on Rime"
originalDescription: "面向魔然的端侧滑动输入系统"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xwxYa/moran-swipe"
homepage: "https://moran-swipe.pages.dev"
language: "Python"
languages: ["Python", "Kotlin"]
languagePcts: [58, 33]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-07T05:17:16Z"
lastCommitAt: "2026-12-29T17:58:50Z"
lastReleaseAt: "2026-12-28T14:28:37Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 78
undervaluedScore: 38
maintainers: ["xwxYa"]
openGraphImageUrl: "https://opengraph.githubassets.com/5654e05afa4bd426a3b67734636e05405f0d2ebff8d002174b3d3effc28a618d/xwxYa/moran-swipe"
---

# moran-swipe

An offline swipe-gesture and single-tap error-correction input method for Rime's 魔然 (Moran), based on Fcitx5-Android. The lexicon, ONNX model, and input-method frontend are decoupled: to update the lexicon or swap the model, just push `moran_trie.bin` / `model.onnx` to the phone, with no need to rebuild the APK.

Online demo: [moran-swipe.pages.dev](https://moran-swipe.pages.dev) (runs a 65 KB Wasm core locally in the browser, no installation needed, to try Moran swiping, swipe-then-auxiliary-code, one-handed layout, and free typing-along; data is not uploaded by default).
