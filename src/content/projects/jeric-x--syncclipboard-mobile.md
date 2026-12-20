---
repo: "Jeric-X/syncclipboard-mobile"
name: "syncclipboard-mobile"
description: "SyncClipboard Mobile App"
originalDescription: "SyncClipboard 移动应用"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Jeric-X/syncclipboard-mobile"
homepage: "https://syncclipboard.top"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [85]
stars: 191
forks: 31
openIssues: 3
closedIssues: 35
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-02-28T03:25:13Z"
lastCommitAt: "2026-12-20T14:53:47Z"
lastReleaseAt: "2026-04-18T03:00:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 38
maintainers: ["Jeric-X", "OMSociety", "Kerwin12"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ef82dc1d5733516bacb6f3478934e9312e3ac28be93b33637abb20f3fafcce2/Jeric-X/syncclipboard-mobile"
discussionCount: 4
---

## Features

- Copy and paste text, images, and files across devices
- Automatic sync in the foreground, and manual sync via the share menu, desktop widget, or app shortcuts
- History supports search, favorites, and custom categories; when using the official server, it can also sync across devices
- Android also supports background auto-sync, a quick settings tile, and automatically uploading SMS verification codes

Supports the SyncClipboard official server, the built-in server of the desktop client, WebDAV, and S3-compatible storage.

## Development

### Install dependencies

```bash
npm install
```

### Generate native projects

```bash
npm run prebuild:android  # Android only
npm run prebuild:ios      # iOS only
npm run prebuild          # All available platforms
```

### Debug run

```bash
# Android
npm run android

# iOS
npm run ios
```

### Build APK

```bash
npm run build:apk
```

### Other commands

```bash
# Type check
npm run type-check

# Lint
npm run lint

# Automatically fix code issues
npm run lint:fix

# Format docs (JSON/Markdown)
npm run format-docs

# Build Expo native plugin
npm run plugin:build
```
