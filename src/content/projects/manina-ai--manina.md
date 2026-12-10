---
repo: "Manina-AI/manina"
name: "manina"
description: "AI phone use that just works. Control real iPhones and Android phones with Manina's own phone-use model (Manina-4B-Lite) — one phone or many, for you or your AI agents."
readmeQualityOk: true
url: "https://github.com/Manina-AI/manina"
homepage: "https://manina.ai/cli"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["agent", "android", "cli", "iphone", "opencode", "phone-use", "airplay", "android-automation", "claude-code", "codex"]
stars: 6
forks: 0
openIssues: 20
closedIssues: 28
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-11-29T15:32:52Z"
lastCommitAt: "2026-12-10T15:53:11Z"
lastReleaseAt: "2026-12-10T15:25:39Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 60
maintainers: ["onehumanbeing", "Mist-wu"]
openGraphImageUrl: "https://opengraph.githubassets.com/a965bb90f540525bed32f1d855daf57082a5f66b35db7b3ca0aa9407efddc765/Manina-AI/manina"
---

**AI phone use that just works.**

Control one real phone or many with Manina's own phone-use model — sign in and use it yourself, or hand it to coding and personal agents (`manina skill install`).

[manina.ai](https://manina.ai) · English · [简体中文](https://github.com/Manina-AI/manina/blob/HEAD/README.zh-CN.md)

## Why Manina

Manina looks at a live video of the phone's screen, not at screenshots, and acts with a model trained for phones.

| | **Manina** | Screenshot-based phone agents<br><sub>adb screencap, WebDriverAgent / XCUITest</sub> |
|---|---|---|
| **Android screen** | **H.264 video stream** ([scrcpy](https://github.com/Genymobile/scrcpy)'s server): **about 40 ms a frame** | `adb screencap`: 400 to 1400 ms a screenshot |
| **Android taps** | **A touch screen of its own** (UHID): taps arrive like a finger's, no injected events | Injected `input tap` events |
| **iPhone screen** | **Live AirPlay mirroring** straight to your Mac or Windows PC | Screenshots from a signed debug helper (WebDriverAgent) |
| **iPhone setup** | **Pair once** over Bluetooth, mirror from Control Centre | Xcode, Developer Mode, a signed helper app |
