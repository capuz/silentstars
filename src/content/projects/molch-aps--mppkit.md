---
repo: "Molch-ApS/MPPKit"
name: "MPPKit"
description: "Native Swift reading and writing of Microsoft Project .mpp files for macOS and iPadOS"
readmeQualityOk: true
url: "https://github.com/Molch-ApS/MPPKit"
homepage: "https://mppstudio.com"
language: "Swift"
languages: ["Swift"]
languagePcts: [92]
topics: ["microsoft-project", "mpp", "swift", "swift-package", "ios", "ios-development", "ios-swift", "ms-project", "ipad", "mac"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-17T20:53:55Z"
lastCommitAt: "2026-12-05T12:26:19Z"
lastReleaseAt: "2026-11-14T17:29:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 60
maintainers: ["hpetersen"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b9aca026a0179638889d5e6c2657b9380de767813aae56273dd8a0fbe30f273/Molch-ApS/MPPKit"
---

# MPPKit

Native Swift reading **and writing** of Microsoft Project `.mpp` files, for
macOS and iPadOS. No JVM, no .NET, no Microsoft Project on the
machine.

MPPKit is the file-format layer of [MPP Studio](https://mppstudio.com), a
Microsoft Project companion for Mac and iPad, and is published under the
[GNU AGPL v3](https://github.com/Molch-ApS/MPPKit/blob/HEAD/LICENSE).

## Status

| | |
|---|---|
| Reader | Working. Field-for-field identical to MPXJ on a real Microsoft 365 file (200 tasks, 213 links, 11 calendars) and on every file the writer produces. |
| Writer | Working, template-based. Output reads back field-for-field identical in MPPKit **and** in MPXJ, an independent reader. |
| Opened in Microsoft Project | **Verified** in Project Professional (Microsoft 365): the sample opens with outline, dates, durations, units, links, calendars, progress and Gantt as written, and Project's own recalculation matches `Scheduler`'s dates. |

## Why this exists

`.mpp` is the only major legacy Office format with **no published Microsoft
specification**. There is no Swift or Objective-C library for it anywhere — the
Apple-platform apps that read `.mpp` all ship closed-source parsers.
