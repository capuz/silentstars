---
repo: "theoden8/webspace_app"
name: "webspace_app"
description: "Your favorite web apps, now on your phone."
readmeQualityOk: true
url: "https://github.com/theoden8/webspace_app"
language: "Dart"
languages: ["Dart"]
languagePcts: [72]
topics: ["webview", "android", "ios", "self-hosted", "privacy"]
stars: 239
forks: 14
openIssues: 13
closedIssues: 65
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2023-04-16T03:22:20Z"
lastCommitAt: "2026-12-29T10:27:03Z"
lastReleaseAt: "2026-03-09T19:31:00Z"
status: "thriving"
tags: ["solo_builder", "funded", "community_hub"]
healthScore: 96
undervaluedScore: 39
maintainers: ["theoden8"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/628469572/53d2057f-1b29-4be2-9e42-e944cfc3b657"
fundingLinks: ["GITHUB:https://github.com/theoden8", "BUY_ME_A_COFFEE:https://buymeacoffee.com/theoden8", "LIBERAPAY:https://liberapay.com/theoden8"]
discussionCount: 22
---

---

&nbsp;&nbsp;

## Overview

WebSpace is a mobile and desktop app that brings all your favorite websites and web apps together in one organized, streamlined interface.

**Features**

- 🗂️ All your web apps in one place, sorted your way
- 👥 Several accounts on the same site, signed in side by side
- 🛡️ Fewer ads, and trackers can't follow you from site to site
- 📲 Your setup moves to a new device in one go

## Installation

### macOS (Homebrew)

```bash
brew install --cask webspace
```

The cask installs the notarized `.dmg` from the [latest release](https://github.com/theoden8/webspace_app/releases/latest). The Mac App Store build is linked above.

### Linux (Snap)

```bash
sudo snap install webspace-app
```

Without a Secret portal on the desktop, connect the keyring plug once so saved secrets persist:

```bash
sudo snap connect webspace-app:password-manager-service
```

## Development

### Prerequisites
- [FVM](https://fvm.app/) (Flutter Version Manager)
- Xcode (for iOS/macOS)
- Android SDK (for Android)
