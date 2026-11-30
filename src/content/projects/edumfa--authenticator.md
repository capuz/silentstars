---
repo: "eduMFA/authenticator"
name: "authenticator"
description: "Authenticator App for eduMFA Authentication Server"
readmeQualityOk: true
url: "https://github.com/eduMFA/authenticator"
homepage: "https://edumfa.io"
language: "Dart"
languages: ["Dart"]
languagePcts: [98]
stars: 5
forks: 3
openIssues: 5
closedIssues: 5
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2025-01-13T09:49:37Z"
lastCommitAt: "2026-11-30T14:04:49Z"
status: "thriving"
tags: []
healthScore: 84
undervaluedScore: 73
maintainers: ["renovate[bot]", "Luc1412", "sysrow"]
openGraphImageUrl: "https://opengraph.githubassets.com/532455f9dc9dd493dd05ee2d5deac1883c7307a7d4f293f6d6220c52bea86038/eduMFA/authenticator"
---

# edumfa-authenticator
Authenticator App for eduMFA Authentication Server

The edumfa-authenticator is the official eduMFA's PUSH authentication companion.

The App is to be used with [eduMFA](https://github.com/edumfa/edumfa), and runs on both Android and iOS.
The edumfa-authenticator can also be configured to support PUSH authentication without Firebase.

The App is a fork of [pi-authenticator](https://github.com/privacyidea/pi-authenticator) with most features removed to ease usability.

# Development

Use Flutter 3.47.7 (bundled Dart 3.13.5). The Flutter version in `pubspec.yaml` also selects the SDK used by CI. Run `flutter pub get` after installing this version.

We use the [Flutter](https://flutter.dev/) framework for developing our application. This enables us to use a single code base for both Android and iOS, for development itself we use [Android Studio](https://developer.android.com/studio) with the official [Flutter plugin](https://github.com/flutter/flutter-intellij).
