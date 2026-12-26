---
repo: "ZaifSenpai/dice_bear"
name: "dice_bear"
description: "DiceBear API wrapper. DiceBear is an avatar library for designers and developers. Generate random avatar profile pictures!"
readmeQualityOk: true
url: "https://github.com/ZaifSenpai/dice_bear"
language: "Dart"
languages: ["Dart"]
languagePcts: [99]
topics: ["hacktoberfest", "dart", "flutter", "profile-image", "profile-picture"]
stars: 19
forks: 10
openIssues: 0
closedIssues: 39
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2022-01-04T05:53:54Z"
lastCommitAt: "2026-12-26T20:40:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 55
maintainers: ["ZaifSenpai"]
openGraphImageUrl: "https://opengraph.githubassets.com/d4d8370871076ef3ae8da29e3e254fd90cb60cc7d8a343be99c1394370d8fe02/ZaifSenpai/dice_bear"
---

# dice_bear

A Flutter package for creating and rendering avatars with the [DiceBear 11.x HTTP API](https://www.dicebear.com/integrations/http-api/). Build a typed request, render it directly, or fetch image bytes and JSON.

## Features

- Typed request and core options.
- 69 concrete DiceBear styles, with generated typed options for each style.
- SVG, PNG, JPEG, WebP, AVIF, and JSON endpoints.
- Validated ranges, colors, variants, and style-specific options.
- Fetch helpers with injectable HTTP clients and explicit HTTP errors.

## Requirements

The package requires Dart 3.9 and Flutter 3.35 or later. The Material UI quick-start example below uses the standalone `material_ui` package, which requires Flutter 3.47 and Dart 3.13 or later; `material_ui` is not a dependency of `dice_bear`.

## Installation

Add the package to your Flutter project:

```sh
flutter pub add dice_bear
```

To use the Material UI widgets in the quick-start example, add the UI package too:

```sh
flutter pub add material_ui
```

Android apps must allow network access. Ensure `android/app/src/main/AndroidManifest.xml` contains:

```xml
<uses-permission android:name="android.permission.INTERNET" />
```
