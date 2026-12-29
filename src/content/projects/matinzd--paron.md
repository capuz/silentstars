---
repo: "matinzd/paron"
name: "paron"
description: "A cross-platform, Xcode-compatible build tool. Bring your Xcode project and build your iOS app with one command."
readmeQualityOk: true
url: "https://github.com/matinzd/paron"
homepage: "https://paron.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["ios-development", "linux", "macos", "xcode"]
stars: 67
forks: 1
openIssues: 59
closedIssues: 139
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-12-21T20:26:27Z"
lastCommitAt: "2026-12-29T17:23:57Z"
lastReleaseAt: "2026-12-29T01:33:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 39
maintainers: ["matinzd"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1506162359/262edb4a-3844-4bd3-80c9-bb1402a56c4a"
---

# Paron: a cross-platform, Xcode-compatible build tool

Paron is a cross-platform, Xcode-compatible build tool. It reads your Xcode project and
builds your iOS app with [Swift Build](https://github.com/matinzd/paron/blob/HEAD/docs/SWIFT_BUILD.md), the open source engine inside Xcode. It
does the work of the tools that only a Mac has: it compiles storyboards and images, links against
**Apple's own SDK stubs**, and signs. The app then runs on a
device, using Apple's frameworks — nothing about the SDK is reimplemented, so anything an
app imports is available.

The command is `paron`. The name comes from *päron*, the Swedish word for pear.

On Linux, nothing here wraps Xcode or Apple's binaries. The toolchain (clang, swiftc,
`ld64.lld`) is open source; the SDK comes from the user's own Xcode installation. On a Mac,
`paron xcodebuild` calls the `xcodebuild` of Xcode, so the same commands work on both. The
reasoning is recorded in [ADR 2](https://github.com/matinzd/paron/blob/HEAD/docs/adr/0002-build-with-apples-sdk.md) and
[ADR 10](https://github.com/matinzd/paron/blob/HEAD/docs/adr/0010-build-with-swift-build.md).
