---
repo: "Knightro63/flutter_angle"
name: "flutter_angle"
description: "Flutters Almost Native Graphics Layer Engine."
readmeQualityOk: true
url: "https://github.com/Knightro63/flutter_angle"
language: "Dart"
languages: ["Dart", "C"]
languagePcts: [52, 46]
stars: 28
forks: 25
openIssues: 12
closedIssues: 29
watchers: 4
contributors: 10
recentReleases: 0
createdAt: "2024-06-06T12:18:11Z"
lastCommitAt: "2026-12-16T16:43:07Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 68
undervaluedScore: 42
maintainers: ["Knightro63", "oyvindfinsnes"]
openGraphImageUrl: "https://opengraph.githubassets.com/55ccdd1e30ee0b8bd9cadc14883faa4a1de6c814f5d0cac0d90d21b167cd7a18/Knightro63/flutter_angle"
---

# flutter_angle

A graphics library for dart (based on [angle](https://github.com/google/angle)) that allows users to view more complex rendering projects like 3D objects and more complex shaders. 

## Features

This is a dart conversion of [flutter_web_gl](https://github.com/FlutterGL/flutter_web_gl/tree/master) originally created by [@escamoteur](https://github.com/escamoteur) and [@kentcb](https://github.com/kentcb).

## Requirements

**MacOS**
 - Minimum os Deployment Target: 10.14
 - Xcode 13 or newer
 - Swift 5
 - Metal supported

**iOS**
 - Minimum os Deployment Target: 12.0
 - Xcode 13 or newer
 - Swift 5
 - Metal supported

**iOS-Simulator**
 - Minimum os Deployment Target: 12.0
 - Xcode 13 or newer
 - Swift 5
 - Metal supported

**Android ANGLE**
 - compileSdkVersion: 34
 - minSdk: 28
 - OpenGL supported
 - Vulkan supported
 - Will automatically revert to OpenGL if below sdk 28

**Android OpenGL**
 - compileSdkVersion: 34
 - minSdk: 21
 - OpenGL supported
 - Not recommended for devices above sdk 27

**Android Emulator**
 - Supported OpenGL only
 - Will automatically revert to OpenGL
