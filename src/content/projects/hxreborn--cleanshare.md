---
repo: "hxreborn/cleanshare"
name: "cleanshare"
description: "Xposed module that removes Direct Share's suggested contact/conversation shortcuts from Android's Share Sheet."
readmeQualityOk: true
url: "https://github.com/hxreborn/cleanshare"
homepage: "https://github.com/Xposed-Modules-Repo/eu.hxreborn.cleanshare"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "direct-share", "lsposed", "share-sheet", "xposed", "xposed-module", "jetpack-compose", "kotlin", "libxposed", "lsposed-module"]
stars: 139
forks: 5
openIssues: 3
closedIssues: 21
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-01-06T16:11:45Z"
lastCommitAt: "2026-10-21T11:03:44Z"
lastReleaseAt: "2026-03-18T17:12:13Z"
status: "quiet"
tags: ["needs_contributors"]
healthScore: 72
undervaluedScore: 41
maintainers: ["hxreborn", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1129111477/9d594cd2-19c2-4d74-8e90-c19827a92da4"
---

# CleanShare

  Xposed module that removes Direct Share's suggested contact/conversation shortcuts from Android's Share Sheet.

## About

Direct Share suggests contacts you emailed once five years ago, colleagues from jobs you no longer
have, and people you'd rather not be reminded of. The suggestions
are [rarely useful](https://support.google.com/android/thread/153774734). I've yet to hit a case
where they helped. Might as well cut the row and skip the hassle.

CleanShare tricks the Share Sheet into thinking it's running on a low-RAM device. Android then skips
the Direct Share pipeline to save resources, so the row never loads.

On devices
with [Android System Intelligence](https://www.androidpolice.com/what-is-android-system-intelligence/),
it also blocks backend shortcut queries to prevent share target profiling.
