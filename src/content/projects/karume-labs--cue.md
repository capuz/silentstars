---
repo: "karume-labs/cue"
name: "cue"
description: "App for watching movies."
readmeQualityOk: true
url: "https://github.com/karume-labs/cue"
homepage: "https://cue.karume.one"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
topics: ["entertainment", "expo", "go", "native-module", "react-native-mmkv", "react-native-reusables", "torrents-downloader", "uniwind", "zustand"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-03-01T18:54:09Z"
lastCommitAt: "2026-12-27T18:25:04Z"
lastReleaseAt: "2026-12-24T13:31:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 65
maintainers: ["karume-labs"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b9551d10e6d08290f44d67c03204de6d7d2b939066722106ea71e73ff0530a5/karume-labs/cue"
---

# Cue

Cue is an Android player with built-in search sources: it finds torrents for
the titles you search, streams them while they download, keeps a local library
and history, downloads for offline viewing, cuts clips, and has an optional
on-device Advanced search.
There is no Cue account and no Cue server that holds your media.

This repository is a bun workspace with two apps.

```
apps/
  mobile/   the Expo / React Native app (Android)
  www/      the static site: landing page, blog, legal pages
docs/       legal markdown (rendered by apps/www), design system, evidence
```

## Requirements

- Bun 1.4 or newer
- Android SDK and a device or emulator for the app
- Node is not required directly; bun runs every script

## Install once

```bash
bun install
```

`bunfig.toml` pins bun's hoisted linker. Metro resolves modules from a flat
tree, so an isolated install breaks `expo start`.

## The app

```bash
bun run dev        # Metro + dev client, from apps/mobile
bun run android    # prebuild and run on a device
bun run build:apk  # torrent daemon + release APK
```
