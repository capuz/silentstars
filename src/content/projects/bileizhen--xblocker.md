---
repo: "bileizhen/XBlocker"
name: "XBlocker"
description: "LSPosed module filtering spam replies in the Android X client (Miuix + Compose UI)"
originalDescription: "LSPosed module filtering spam replies in the Android X client (Miuix + Compose UI)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bileizhen/XBlocker"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [98]
stars: 58
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-06T16:09:27Z"
lastCommitAt: "2026-12-22T20:13:06Z"
lastReleaseAt: "2026-09-07T14:43:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 11
maintainers: ["bileizhen", "TheOneAdonis"]
openGraphImageUrl: "https://opengraph.githubassets.com/496f050115db4a1aa824242affd6d4db037ed5fbd9e4f5c9b69ebac3890f6556/bileizhen/XBlocker"
---

# [XBlocker](https://github.com/bileizhen/XBlocker)

An LSPosed filtering module for the native Android X client

## Project Overview

XBlocker is an LSPosed filtering module for the native Android X client. It matches rules locally on the device, hiding spam replies, promotional content, and specified categories. All of this happens inside the X process, and no content is sent to any server.

The module prioritizes detecting the OkHttp GraphQL entry point. When the fixed entry point is unavailable, it uses DexKit to locate it by signature and cache the result, falling back to Jackson / LoganSquare when necessary. Unrecognized data structures are passed through unchanged.

“Block promoted ads” hooks into SSP ad policy disabling, video ad slot filtering, and shared timeline state filtering. A new “Video ads” category has been added to the log page, and the diagnostics page shows the adaptation status and the number of ad slots actually removed. Currently, entry point location, hook loading, and policy interception have been verified on X 12.35.0. On-device acceptance testing of full video streams and removal of cached ad slots has not yet been completed.
