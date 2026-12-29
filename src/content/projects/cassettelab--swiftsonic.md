---
repo: "CassetteLab/SwiftSonic"
name: "SwiftSonic"
description: "A Modern Swift-native client for the Subsonic and OpenSubsonic APIs."
readmeQualityOk: true
url: "https://github.com/CassetteLab/SwiftSonic"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["navidrome", "opensubsonic", "opensubsonic-client", "subsonic", "subsonic-client", "swift", "swift-package-manager", "swift6"]
stars: 19
forks: 7
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-23T16:07:27Z"
lastCommitAt: "2026-12-29T17:04:50Z"
lastReleaseAt: "2026-05-16T11:34:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 27
maintainers: ["MathieuDubart"]
openGraphImageUrl: "https://opengraph.githubassets.com/38e4fbaeccd97a43f91301c844c5783aaf5666f971753516e8ab8fe9ed840eb8/CassetteLab/SwiftSonic"
discussionCount: 2
---

# SwiftSonic

A modern, Swift-native client for the [Subsonic](http://www.subsonic.org/pages/api.jsp) and [OpenSubsonic](https://opensubsonic.netlify.app/) APIs.

```swift
import SwiftSonic

let client = SwiftSonicClient(
    serverURL: URL(string: "https://music.example.com")!,
    username: "alice",
    password: "secret"
)
let artists = try await client.getArtists()
```

That's it. No setup, no singleton, no global state.

---

## Why SwiftSonic?

Every existing Swift Subsonic client is either abandoned, built on Alamofire, or missing OpenSubsonic support entirely. SwiftSonic fills that gap:

| | SwiftSonic | SubsonicKit | SubSonicAPI |
|---|---|---|---|
| Swift 6 strict concurrency | ✅ | ❌ | ❌ |
| OpenSubsonic extensions | ✅ | ❌ | ❌ |
| Zero dependencies | ✅ | ❌ (Alamofire) | ❌ |
| async/await native | ✅ | ✅ | ❌ |
| Typed error codes | ✅ | ❌ | ❌ |
| Injectable transport | ✅ | ❌ | ❌ |
| Actively maintained | ✅ | ⚠️ | ❌ |
| Automatic retry | ✅ | ❌ | ❌ |
| Observability hook | ✅ | ❌ | ❌ |

---

## Requirements

- iOS 16+ / macOS 13+ / tvOS 16+ / watchOS 9+ / visionOS 1+
- Swift 5.9+
- Xcode 15+

---
