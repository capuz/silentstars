---
repo: "speced/bikeshed-data"
name: "bikeshed-data"
description: "Bikeshed datafiles and scripts to update them."
readmeQualityOk: true
url: "https://github.com/speced/bikeshed-data"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 11
forks: 7
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2017-08-24T21:26:04Z"
lastCommitAt: "2026-12-22T19:20:03Z"
lastReleaseAt: "2026-12-14T10:54:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine", "fork_magnet"]
healthScore: 100
undervaluedScore: 88
maintainers: ["tabatkins"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8b2bc35062fae04b952c659d21262993179ff51abb6f7263af93b1b8bf84085/speced/bikeshed-data"
postedAt: "2026-08-18T04:13:16.671Z"
---

# bikeshed-data

The [Bikeshed](https://github.com/tabatkins/bikeshed) document processor
relies on information from several external services
for several of its features —
autolinking, bibliographies, etc.

This project fetches all the information Bikeshed needs
and digests it directly into the format Bikeshed wants to work with,
so that Bikeshed's update process can run as quickly and smoothly as possible,
while also limiting the stress on the databases that source the data.

You probably don't want to file a bug on this project;
most likely, you want to file it on [Bikeshed](https://github.com/tabatkins/bikeshed/issues/).
However, if this project stops updating for some reason
(it typically receives a new commit at least twice an hour),
feel free to file an issue,
as the updater process may have fallen over
and be in need of manual restarting.

If you need to clone this repository, use a shallow checkout (e.g. `git clone --depth=1 https://github.com/speced/bikeshed-data.git`) to avoid pulling in years of frequent automated updates.
