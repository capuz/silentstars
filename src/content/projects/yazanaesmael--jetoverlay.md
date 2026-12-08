---
repo: "YazanAesmael/JetOverlay"
name: "JetOverlay"
description: "A lightweight, Compose-first Android Overlay SDK. Features physics-based dragging, isolated Lifecycle/ViewModel scopes, and Foreground Service persistence (Kotlin, Jetpack Compose, WindowManager, Android Service)."
readmeQualityOk: true
url: "https://github.com/YazanAesmael/JetOverlay"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "android-overlay", "android-sdk", "android-service", "jetpack-compose", "overlayed-app"]
stars: 19
forks: 3
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-01-01T18:22:53Z"
lastCommitAt: "2026-12-08T13:47:06Z"
lastReleaseAt: "2026-02-07T09:53:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 41
maintainers: ["YazanAesmael", "tymwitko"]
openGraphImageUrl: "https://opengraph.githubassets.com/059b409bff68ed44030e3d2be950d1c1cf1e2850a2e540a88a35139e4e252a01/YazanAesmael/JetOverlay"
discussionCount: 1
---

# JetOverlay 🚀

**JetOverlay** is a modern, lightweight Android library built entirely with **Jetpack Compose**. It allows you to easily display floating overlay windows (like Chat Heads or Bubbles) over other apps, managing the complex `WindowManager` and foreground-service lifecycle for you. Granting the required permissions stays in your app's hands (see [Quick Start](#-quick-start)).

## ✨ Features

* **100% Jetpack Compose:** Write your overlay UI using standard Composable functions.
* **Draggable Overlays:** Drag overlays anywhere on screen, with an option to lock them in place.
* **Lifecycle Aware:** Automatically handles `ViewModelStore` and `LifecycleOwner` for your overlays, preventing memory leaks.
* **Drag-to-Dismiss:** Built-in "Trash Can" target to easily close overlays by dragging them to the bottom.
* **Customizable:** Control notification channels, dismiss targets, and overlay configuration with a simple API.
* **Manifest Ready:** The library declares `SYSTEM_ALERT_WINDOW`, the foreground service and `POST_NOTIFICATIONS`. Your app still has to ask the user to grant them (Quick Start shows how).
