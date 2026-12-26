---
repo: "zcalusic/update-notifier"
name: "update-notifier"
description: "Notify when Debian package updates are available."
readmeQualityOk: true
url: "https://github.com/zcalusic/update-notifier"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["debian", "desktop"]
stars: 14
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2016-08-26T08:04:52Z"
lastCommitAt: "2026-12-26T20:38:04Z"
lastReleaseAt: "2026-12-26T20:39:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 63
maintainers: ["zcalusic"]
openGraphImageUrl: "https://opengraph.githubassets.com/10d93b394280479f587f424f82edd06afd313c3971d6cc7bed261f95683c7738/zcalusic/update-notifier"
---

# Update notifier

Update notifier displays notification and an icon in the panel tray area when Debian package updates are available. You
can hover the mouse over the icon to check how many updates are available. It's especially suitable for Debian
testing/unstable users, because it checks for updates very often. Developed and tested on Xfce desktop environment, currently on Debian forky.

&nbsp;

## Motivation

Once upon a time, there was this neat little package in the Debian GNU/Linux repository called update-notifier. It
notified when package updates were available. Nowadays, the same named package in the repository is marked transitional,
and is depending on quite a large number of other application and library packages. But, I wanted just the icon! So, I
used that as an excuse to see how hard it would be to write something like that in Go. Not at all, it seems.

## Requirements

To compile:
- Go 1.27+
