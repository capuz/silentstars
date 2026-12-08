---
repo: "infobip/mobile-messaging-flutter-plugin"
name: "mobile-messaging-flutter-plugin"
description: "Mobile Messaging SDK plugin for Flutter projects"
readmeQualityOk: true
url: "https://github.com/infobip/mobile-messaging-flutter-plugin"
language: "Dart"
languages: ["Dart", "Java", "Swift"]
languagePcts: [47, 29, 22]
topics: ["flutter", "flutter-plugin", "ios", "android", "push-notifications", "push"]
stars: 10
forks: 11
openIssues: 1
closedIssues: 29
watchers: 12
contributors: 13
recentReleases: 0
createdAt: "2021-07-01T10:27:27Z"
lastCommitAt: "2026-12-08T13:38:02Z"
lastReleaseAt: "2022-11-25T11:47:55Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 81
undervaluedScore: 69
maintainers: ["ikresicc", "jakubdzubak1", "fortesdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/57fc2659757c3260e8a2bdb6c6cac84541e2e51c87a6c168049c0a7f8a169c69/infobip/mobile-messaging-flutter-plugin"
---

# Mobile Messaging SDK plugin for Flutter

Mobile Messaging SDK is designed and developed to easily enable push notification channel in your mobile application. In almost no time of implementation you get push notification in your application and access to the features of [Infobip IP Messaging Platform](https://www.infobip.com/en/products/mobile-app-messaging).
The document describes plugin integration steps for your Flutter project.

* [Requirements](#requirements)
* [Quick start guide](#quick-start-guide)

## Requirements
- Flutter 3.44.0+

- For iOS project:
  - Xcode 16 or newer
  - Minimum deployment target 15.0
  - Enabled Swift Package Manager (SPM)

> ### Notice
> From plugin version 11.0.0 the iOS side of the plugin is integrated **only via Swift Package Manager**. CocoaPods integration is **DEPRECATED** and supported by plugin versions below 11.0.0 only. To migrate, follow the [migration guide](https://github.com/infobip/mobile-messaging-flutter-plugin/wiki/Migration-Guides#migration-from-10x-to-110).

- For Android project:
  - Android Studio
  - Supported API Levels: 23 (Android 6.0 - Marshmallow) - 37 (Android 17)
