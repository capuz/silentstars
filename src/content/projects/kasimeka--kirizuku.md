---
repo: "kasimeka/kirizuku"
name: "kirizuku"
description: "ADB-first rewrite of Shizuku-Next focused on stealth, robust startup methods, and power efficiency. Fully rewritten in Kotlin, Rust, and Lua extensions."
readmeQualityOk: true
url: "https://github.com/kasimeka/kirizuku"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [92]
topics: ["shevery", "shizuku", "shizuku-api"]
stars: 104
forks: 1
openIssues: 3
closedIssues: 15
watchers: 3
contributors: 1
recentReleases: 10
createdAt: "2026-12-03T05:01:02Z"
lastCommitAt: "2027-01-01T11:43:51Z"
lastReleaseAt: "2027-01-01T11:43:31Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 35
maintainers: ["kasimeka"]
openGraphImageUrl: "https://opengraph.githubassets.com/cff9d3cdb5faaf540df440eaa65a13a797940cd6672bdc18de3c9ab351145d0e/kasimeka/kirizuku"
fundingLinks: ["GITHUB:https://github.com/kasimeka"]
discussionCount: 0
---

# kirizuku

A Shizuku manager for Android 11+, forked from [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next).
Keeps `moe.shizuku.privileged.api` and the Shizuku wire protocol, so existing Shizuku apps work as-is.

ADB-first: starts over Wireless debugging, Loopback or USB debugging, no root needed. A phone that has root can start it with root instead.

## Install

Requires Android 11+. Grab an APK from [Releases](https://github.com/kasimeka/kirizuku/releases).

> Signed with its own key, so it cannot be installed over official Shizuku, thedjchi's fork, or Shizuku-Next. Export your settings, uninstall the old manager, then install kirizuku. Any server started by the old manager stays running until stopped or rebooted.

## Extensions

kirizuku’s tools are sandboxed **Lua 5.4.9** modules powered by the standalone [kirizuku-extensions-api](https://github.com/kasimeka/kirizuku-extensions-api) library — separate from kirizuku itself, updated independently via GitHub Releases, and completely unloaded when disabled or removed.
