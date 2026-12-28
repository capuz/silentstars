---
repo: "elegantchaos/ReleaseTools"
name: "ReleaseTools"
description: "A set of utilities to help with Xcode releases."
readmeQualityOk: true
url: "https://github.com/elegantchaos/ReleaseTools"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
stars: 9
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2019-04-17T12:51:56Z"
lastCommitAt: "2026-12-28T14:39:33Z"
lastReleaseAt: "2020-03-13T18:23:24Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 93
undervaluedScore: 59
maintainers: ["samdeane"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d16a6ca9057eee763e5bd31bb546cb283b66fc1b4e901d6fc763988cf001d6e/elegantchaos/ReleaseTools"
---

[release shield]: https://img.shields.io/github/v/release/elegantchaos/ReleaseTools
[platforms shield]: https://img.shields.io/badge/platforms-macOS-lightgrey.svg?style=flat "macOS"
[tests shield]: https://github.com/elegantchaos/ReleaseTools/workflows/Tests/badge.svg
[swift 6.4 shield]: https://img.shields.io/badge/swift-6.4-F05138.svg "Swift 6.4"

[swift]: https://swift.org
[releases]: https://github.com/elegantchaos/ReleaseTools/releases
[actions]: https://github.com/elegantchaos/ReleaseTools/actions

ReleaseTools provides the `rt` command-line tool for iOS and macOS application releases.

Think [Fastlane](https://fastlane.tools/), but much simpler (and consequently much less capable).

The main activities supported are:
- calculating a build number and injecting it whilst building or archiving
- exporting and uploading an archive to the App Store portal
- (or) notarising and building a Sparkle feed for an externally distributed macOS app.

## Uploading To App Store

When publishing via the App Store Connect portal, the main command is:

```shell
rt submit
```

This builds an archive, exports it, and uploads it to App Store Connect using the configured credentials.
