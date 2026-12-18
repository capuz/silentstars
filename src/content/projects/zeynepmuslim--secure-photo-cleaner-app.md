---
repo: "zeynepmuslim/secure-photo-cleaner-app"
name: "secure-photo-cleaner-app"
description: "Secure Photo Cleaner"
readmeQualityOk: true
url: "https://github.com/zeynepmuslim/secure-photo-cleaner-app"
language: "Swift"
languages: ["Swift"]
languagePcts: [99]
stars: 16
forks: 1
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-23T14:16:48Z"
lastCommitAt: "2026-12-18T22:19:14Z"
lastReleaseAt: "2026-06-29T12:17:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 71
undervaluedScore: 35
maintainers: ["zeynepmuslim"]
openGraphImageUrl: "https://opengraph.githubassets.com/94b6e9627fa537975b907a9cfbe2976ef9b0411d2b68e05297fb0f86b8e2ca08/zeynepmuslim/secure-photo-cleaner-app"
---

# secure-photo-cleaner-app

# Purgio

**Free, safe and simple photo cleanup for iPhone.** Native iOS, fully offline, ML-powered.

## Highlights

- **Fully offline.** Zero networking layer, no third-party SDKs, no analytics, no telemetry. The app makes no outbound HTTP requests. Photos never leave the device.
- **Native on-device ML.** Apple Vision powers similar-photo grouping (`VNGenerateImageFeaturePrintRequest`), and Core Image's `CIDetector` (`CIDetectorEyeBlink`) handles closed-eye detection. Similarity runs in time-windowed clusters to keep complexity bounded on large libraries.
- **iCloud-aware.** iCloud Photo Library assets are handled gracefully through `PHImageManager` with low-quality previews and explicit offline fallbacks. Network access for iCloud downloads is opt-in via Settings.
- **Built for iPhone Duo.** Every screen has its own layout for each state of the foldable.
- **iOS 15+ support.** The audience that needs cleanup tools the most is on older devices where storage pressure is real. The app deliberately targets iOS 15.0 with availability guards around newer APIs, rather than dropping legacy users for the sake of newer SDK conveniences.
