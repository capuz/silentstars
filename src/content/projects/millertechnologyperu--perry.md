---
repo: "MillerTechnologyPeru/Perry"
name: "Perry"
description: "Darwin App Loader and Runtime"
readmeQualityOk: true
url: "https://github.com/MillerTechnologyPeru/Perry"
homepage: "http://millertechnology.org/Perry"
language: "Swift"
languages: ["Swift"]
languagePcts: [72]
topics: ["darwin", "ios", "macos", "objective-c", "swift"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-11-02T00:15:45Z"
lastCommitAt: "2026-12-29T17:08:21Z"
lastReleaseAt: "2026-12-19T07:34:58Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 65
maintainers: ["colemancda"]
openGraphImageUrl: "https://opengraph.githubassets.com/556e6f1362a6b1e5c61c4e420cb1587b6cca47b4d03f28162ff81d8620ff6432/MillerTechnologyPeru/Perry"
---

# Perry

 
Run iOS and macOS apps on Linux and Android, natively.
 
Perry loads prebuilt Mach-O binaries into a Linux process and binds their
imports to Linux shared libraries ("providers") that implement Apple's
libraries and frameworks behind the Darwin ABI. There is no CPU emulation
and no Darwin kernel layer: an app's own code runs on the host CPU, and
everything it calls is ordinary Linux code, mostly written in Swift.
 
> Frameworks are Linux ELF code; only the ABI boundary is Darwin.

Discord: https://discord.gg/eNJhAapWhg
 
## Steam compatibility tool

See [Steam installation and distribution](https://github.com/MillerTechnologyPeru/Perry/blob/HEAD/Steam/README.md) for the AMD64 and ARM64 packages, runtime requirements and FEX setup.
