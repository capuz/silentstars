---
repo: "ChenYilong/CYLTabBarController-Swift"
name: "CYLTabBarController-Swift"
description: "Swift版本的CYLTabBarController （ https://github.com/ChenYilong/CYLTabBarController ），支持 CocoaPods 。"
readmeQualityOk: true
url: "https://github.com/ChenYilong/CYLTabBarController-Swift"
language: "Objective-C"
languages: ["Objective-C"]
languagePcts: [99]
stars: 11
forks: 4
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2016-05-21T03:16:04Z"
lastCommitAt: "2026-12-01T23:59:16Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 70
undervaluedScore: 29
maintainers: ["ChenYilong"]
openGraphImageUrl: "https://opengraph.githubassets.com/b94e2a0df26315c109d99c5a910651c0071b4583b2df3c22d6ad77718244414a/ChenYilong/CYLTabBarController-Swift"
---

# CYLTabBarController for Swift Package Manager (source mirror)

This repository is a **source mirror** of [ChenYilong/CYLTabBarController](https://github.com/ChenYilong/CYLTabBarController), made for
Swift Package Manager (SwiftPM). It holds only `Package.swift`, the library sources in `CYLTabBarController/` and the `LICENSE`, so adding it
to a project downloads a few megabytes, not the whole repository (see [issue 826](https://github.com/ChenYilong/CYLTabBarController/issues/826)).
Do not edit it: every file is replaced when the mirror is synced (`scripts/sync-spm-mirror.sh` in the source repository).
Issues and pull requests belong to the source repository.

This copy: branch `master`, source commit `960dc211d829d540e5249cf13b6e8ec1b24fbca2`. Products of this branch: CYLTabBarController.

```swift
dependencies: [
    .package(url: "https://github.com/ChenYilong/CYLTabBarController-Swift.git", branch: "master"),
],
targets: [
    .target(name: "YourApp", dependencies: [
        .product(name: "CYLTabBarController", package: "CYLTabBarController-Swift"),
    ]),
]
```
