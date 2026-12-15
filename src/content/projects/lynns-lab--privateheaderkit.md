---
repo: "lynns-lab/PrivateHeaderKit"
name: "PrivateHeaderKit"
description: "Generate private framework headers for iOS simulator runtimes and macOS system frameworks (dyld shared cache aware)."
readmeQualityOk: true
url: "https://github.com/lynns-lab/PrivateHeaderKit"
language: "Swift"
languages: ["Swift"]
languagePcts: [89]
topics: ["ios", "private-api", "private-frameworks", "swift", "dyld-shared-cache", "macos"]
stars: 19
forks: 2
openIssues: 0
closedIssues: 79
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-02-01T02:02:20Z"
lastCommitAt: "2026-12-15T23:36:38Z"
lastReleaseAt: "2026-02-18T16:57:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 58
maintainers: ["lynnswap", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/12d2e50f2e3adfb72a2a719676124ff72fb40fffd413483d98dd2e31a089054c/lynns-lab/PrivateHeaderKit"
---

# PrivateHeaderKit

[日本語](https://github.com/lynns-lab/PrivateHeaderKit/blob/HEAD/README.ja.md)

A CLI for generating private headers and searching symbol names on macOS, iOS,
and watchOS. Sources are this Mac's macOS installation, installed Simulator
runtimes, or an iPhoneOS environment reachable over SSH, such as a jailbroken
iPhone or vphone.

Homebrew distribution and CI verification target Apple Silicon Macs running
macOS 26 or later. Simulator generation also requires Xcode and the matching
runtime. SSH generation requires an SSH server, `tar`, and permission to run the
bundled iPhoneOS helper on the peer.

## Quick start

### Install

For a new installation, use [Homebrew](https://brew.sh/):

```sh
brew install lynns-lab/tap/privateheaderkit
```
