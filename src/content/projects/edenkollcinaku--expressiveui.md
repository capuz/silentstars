---
repo: "edenkollcinaku/ExpressiveUI"
name: "ExpressiveUI"
description: "Material 3 Expressive components for SwiftUI"
readmeQualityOk: true
url: "https://github.com/edenkollcinaku/ExpressiveUI"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["material-3-expressive", "material-design", "material-ui", "material3", "swift"]
stars: 48
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-09-09T10:34:46Z"
lastCommitAt: "2026-12-05T19:38:51Z"
lastReleaseAt: "2026-09-10T18:09:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 21
maintainers: ["edenkollcinaku"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1362538939/1c08be59-31ce-452f-848d-01f7c9bd7e39"
---

# ExpressiveUI

Material 3 Expressive components for SwiftUI, built from the spec's own design tokens.

SwiftUI's stock controls are UIKit's controls. Material 3 names different geometry, different
colour roles, and different motion for the same idea — a Material switch is not a tinted
`Toggle`. ExpressiveUI implements those controls properly, one at a time, with each measurement
traced back to the token it comes from rather than eyeballed from a screenshot.

Extracted from a shipping app, so every component here is one that survived real use.

> Not affiliated with or endorsed by Google. "Material Design" is Google's trademark; this is an
> independent SwiftUI implementation of the publicly documented specification.

## Install

```swift
.package(url: "https://github.com/edenkollcinaku/ExpressiveUI.git", from: "0.1.0")
```

Requires iOS 16 / macOS 13.

## Use

```swift
import ExpressiveUI

Toggle("Reminders", isOn: $remindersOn)
    .toggleStyle(.expressive)
```

That renders with Material 3's baseline scheme. To use your own palette, map it onto
`ExpressiveColors` once near the root:
