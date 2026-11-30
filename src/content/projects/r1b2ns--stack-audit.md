---
repo: "r1b2ns/stack-audit"
name: "stack-audit"
description: "One debug inspector for KMP, Android, iOS and Flutter. Network, WebSocket, storage, SQL, analytics and feature flags, with secrets masked on the device."
readmeQualityOk: true
url: "https://github.com/r1b2ns/stack-audit"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [80]
topics: ["analytics", "android", "compose-multiplatform", "debugging", "developer-tools", "feature-flags", "flutter", "ios", "kmp", "kotlin-multiplatform"]
stars: 5
forks: 1
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-11-24T17:16:13Z"
lastCommitAt: "2026-11-30T14:13:54Z"
lastReleaseAt: "2026-11-30T13:57:12Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 62
maintainers: ["r1b2ns", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1470511798/b55bb8a8-4a5f-4014-850f-e03946a2e32e"
---

Network, WebSocket, storage, SQL, analytics and feature flags, with secrets masked on the device.

StackAudit is a free, open-source library that records what your app does at runtime and lets you browse it on the device. Shake the phone and see every request, WebSocket frame, stored value, SQL statement, analytics event and feature flag, on Android and iOS, from the same tool.

```kotlin
StackAudit.start()
```

On iOS, that one call also captures URLSession traffic with no extra code. On Android, you then wire up each source you want recorded, such as `OkHttpClient.Builder().audited()`. See [Quick start](#android).
