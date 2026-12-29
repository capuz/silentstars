---
repo: "JarlPenguin/blockheads-android-patches"
name: "blockheads-android-patches"
description: "Patches for The Blockheads on modern Android devices"
readmeQualityOk: true
url: "https://github.com/JarlPenguin/blockheads-android-patches"
language: "C"
languages: ["C"]
languagePcts: [96]
stars: 9
forks: 0
openIssues: 2
closedIssues: 13
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-08-02T19:15:41Z"
lastCommitAt: "2026-12-29T08:06:12Z"
lastReleaseAt: "2026-10-13T06:19:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 80
undervaluedScore: 26
maintainers: ["JarlPenguin"]
openGraphImageUrl: "https://opengraph.githubassets.com/61a5f974772b1cf87b28235d0e6813283803417e6f0524fb101f60a3a0039bc1/JarlPenguin/blockheads-android-patches"
---

# Patch The Blockheads APK for modern Android devices

These patches were designed mostly with the help of LLMs for v1.7.5 and were tested on the following devices:

* Motorola Moto G5S Plus running Android 8.1 (32-bit, stock)
* Samsung Galaxy S23+ running Android 16 (32+64-bit, stock)
* Samsung Galaxy Tab S9 running Android 16 (32+64-bit, stock)
* Xiaomi Poco X3 NFC running Android 16 (32+64-bit, custom ROM)

Keep in mind that The Blockheads is a 32-bit app. Some newer Android devices (such as Pixel 7 and newer, Galaxy S24 and newer, among others) no longer support 32-bit apps at all. On those devices, you may need either an Android emulator/virtual machine capable of running 32-bit apps (one known option is [VPhoneOS](https://play.google.com/store/apps/details?id=com.yoyo.snake.rush)) or a custom ROM that restores 32-bit app support. Use third-party ROMs and emulators at your own risk.

## List of patches and what they do

### `adaptive-icon.patch`
* Adds support for adaptive icons

### `audio-fix.patch`
* Fixes music not resuming after backgrounding
* Fixes main menu music not looping
* Fixes music never starting when the game is launched while another app is playing audio
