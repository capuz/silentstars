---
repo: "jainsahab/AndroidSnooper"
name: "AndroidSnooper"
description: "Android library to record the network calls through the interceptor mechanism of the http clients."
readmeQualityOk: true
url: "https://github.com/jainsahab/AndroidSnooper"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "http-client", "http-inspection", "interceptor", "debugging", "debugging-tool", "android-library", "java"]
stars: 169
forks: 24
openIssues: 7
closedIssues: 24
watchers: 7
contributors: 5
recentReleases: 0
createdAt: "2017-02-19T15:07:04Z"
lastCommitAt: "2026-12-26T10:26:02Z"
lastReleaseAt: "2019-06-06T17:30:43Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 95
undervaluedScore: 29
maintainers: ["jainsahab", "its-snorlax"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd70a5e48b830847efbb6beb7b2e7a7a6777751043ee9e0cecbc3ba691b8edbb/jainsahab/AndroidSnooper"
---

# Android Snooper

## Introduction
Android Snooper is a lightweight in-app debugging library for Android (inspired by iOS [FLEX](https://github.com/Flipboard/FLEX)). Shake your device while running a debug/QA build to inspect your app's **HTTP Network History**, including intercepted requests, responses, headers, and errors, with JSON/XML formatting, search, clipboard copy, and log sharing (using app-private `cacheDir` via `FileProvider`, with no storage permissions required).

## Requirements
- Android **API 21+** (Android 5.0+)
- **AndroidX**
- **OkHttp 4.x** (when using `Snooper-Okhttp`)

## Integration
Add `mavenCentral()` to your repositories and include the full artifacts in `debugImplementation` and the `-No-Op` stubs in `releaseImplementation` so production builds ship zero debugging code:
