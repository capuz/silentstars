---
repo: "Luwi-developers/Luwi"
name: "Luwi"
description: "DSH for Android, built on LittleWhale (dsh ported to Android by Miuzarte)"
originalDescription: "DSH for Android, built on LittleWhale (dsh ported to Android by Miuzarte)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Luwi-developers/Luwi"
homepage: "https://github.com/Luwi-developers/Luwi/releases"
language: "JavaScript"
languages: ["JavaScript", "Kotlin"]
languagePcts: [49, 47]
topics: ["ai-agent", "android", "dsh", "on-device-ai"]
stars: 13
forks: 1
openIssues: 15
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-03T17:09:08Z"
lastCommitAt: "2026-11-25T14:43:43Z"
lastReleaseAt: "2026-10-10T08:45:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 77
undervaluedScore: 45
maintainers: ["yuloong07-star"]
openGraphImageUrl: "https://opengraph.githubassets.com/8205b407d01a2fbd76f9a130753bba1e480b4206b66d1168104ba53fc417af4f/Luwi-developers/Luwi"
---

# Luwi

**DSH** for Android — an app that puts [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) (dsh) on your phone.

One Android device serves as both the **host** and the **controlled end** of dsh at the same time. The interface is dsh's own Web GUI, running inside a WebView. The native side exposes the screen, input, and system capabilities to the model as native dsh tools. It works right after installation, with no second computer and no Termux needed. If you want to keep using the computer setup, enable "LAN access" and connect from a browser, or enable `luwi-dsh-sync` to mirror sessions and workspaces between the two (off by default, see below).

In one sentence: **let AI operate your phone the way a person does.**

**System requirements: Android 13 (API 33) or higher.** The app declares `minSdk = 33`, so Android 12 and below cannot install it. The installer will report it as incompatible. Earlier versions have also all been API 33, so there is no older package to fall back to.

Using the virtual display requires **either [Shizuku](https://github.com/RikkaApps/Shizuku) or root (KernelSU / Magisk)**. Pick one.
