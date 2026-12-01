---
repo: "Jimbambuli/apk-starter"
name: "apk-starter"
description: "Run Android apps (APK) on the Linux desktop – Flatpak built on Android Translation Layer"
readmeQualityOk: true
url: "https://github.com/Jimbambuli/apk-starter"
language: "Python"
languages: ["Python", "CSS"]
languagePcts: [57, 34]
topics: ["android", "android-translation-layer", "apk", "flatpak", "linux", "waydroid-alternative"]
stars: 16
forks: 1
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-10-31T11:55:14Z"
lastCommitAt: "2026-12-01T09:03:14Z"
lastReleaseAt: "2026-11-29T15:59:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 40
maintainers: ["Jimbambuli"]
openGraphImageUrl: "https://opengraph.githubassets.com/3aba6f6b92e5999de9f6c79861a108eb2739d0f5612df99e7a277d94fe9a90b9/Jimbambuli/apk-starter"
---

# APK Starter

**Run Android apps on Linux as native windows. No emulator, no container.**

APK Starter runs Android apps (APK files) on the Linux desktop: each app gets its own window, a menu entry and its
own data folder. It is a Flatpak built on
[Android Translation Layer (ATL)](https://gitlab.com/android_translation_layer/android_translation_layer); apps are
normal Linux processes, there is no Android system, image or virtual machine. For x86_64 PCs and aarch64 devices
(for example phones with postmarketOS and Phosh). Apps that are ARM-only also run on x86_64: they are translated
on the fly through Digitalis (Berberis), for example Angry Birds 2.

The window above shows Angry Birds 2, an ARM-only game, running on x86_64 through Digitalis. Screenshots of third-party apps for
illustration; APK Starter is not affiliated with their developers.

More screenshots and the list of tested apps: [project page](https://jimbambuli.github.io/apk-starter/).

## Install

```
flatpak install --user https://jimbambuli.github.io/apk-starter/io.github.Jimbambuli.ApkStarter.flatpakref
```
