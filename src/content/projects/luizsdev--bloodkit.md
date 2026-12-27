---
repo: "luizsdev/BloodKit"
name: "BloodKit"
description: "50 open-source projects for Blood developers. Explore 46 native packages for Node.js, Python and C, three Swift libraries and a gesture simulator."
readmeQualityOk: true
url: "https://github.com/luizsdev/BloodKit"
language: "Python"
languages: ["Python"]
languagePcts: [71]
topics: ["benchmarks", "blood-lang", "macos", "swift", "swift-package-manager", "audio-processing", "c", "ctypes", "image-processing", "python"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-27T00:48:09Z"
lastCommitAt: "2026-12-27T07:48:26Z"
lastReleaseAt: "2026-12-27T07:39:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 29
maintainers: ["luizsdev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1513182057/b812b474-ada2-46ac-985b-cdf6cdd7edbb"
---

**BloodKit** provides 46 native [Blood](https://blood-lang.org/) modules for images, audio, text, time series, tables and geometry. Use them from Swift, JavaScript, TypeScript, Python or C.

## Install BloodKit 0.2.0

All three prebuilt packages target **macOS 15+ on Apple Silicon** and include the native libraries. No Blood compiler is required.

| Runtime | Install | Examples |
| --- | --- | --- |
| Swift 6+ | `.package(url: "https://github.com/luizsdev/BloodKit.git", exact: "0.2.0")` | [SwiftPM and Xcode](#bloodkit-for-swiftpm) |
| Node.js 20+ | `npm install bloodkit` | [JavaScript](#javascript) · [TypeScript](#typescript) |
| Python 3.9+ | `python3 -m pip install bloodkit` | [Python](#python-39) |

In Xcode, paste `https://github.com/luizsdev/BloodKit.git` into **Add Package Dependencies**, choose **Exact Version** `0.2.0` and link **BloodKit**.

```swift
import BloodKit

let distance = try TextDistance.distance("kitten", "sitting") // 3
```

[All 46 modules](#native-packages) · [Swift API index](https://github.com/luizsdev/BloodKit/blob/HEAD/SWIFT.md) · [Build from source](#native-packages) · [C ABI](#use-the-c-abi) · [Benchmarks](#benchmarks) · [Gesture lab](#gesture-lab)
