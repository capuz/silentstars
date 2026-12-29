---
repo: "ActivityWatch/aw-watcher-window"
name: "aw-watcher-window"
description: "Cross-platform window watcher (for use with ActivityWatch)"
readmeQualityOk: true
url: "https://github.com/ActivityWatch/aw-watcher-window"
language: "Python"
languages: ["Python", "Swift"]
languagePcts: [76, 22]
topics: ["quantified-self", "activitywatch", "activitywatch-watcher", "active-window"]
stars: 136
forks: 97
openIssues: 15
closedIssues: 48
watchers: 10
contributors: 30
recentReleases: 0
createdAt: "2016-08-19T14:03:34Z"
lastCommitAt: "2026-12-29T14:38:24Z"
status: "thriving"
tags: ["legacy_hero", "funded", "fork_magnet"]
healthScore: 89
undervaluedScore: 48
maintainers: ["TimeToBuildBob", "TimeToLearnAlice", "ErikBjare"]
openGraphImageUrl: "https://opengraph.githubassets.com/25de834e26676ba2eaff30c353e97a79482682fd48a0efb0b6704b0e867ced48/ActivityWatch/aw-watcher-window"
fundingLinks: ["GITHUB:https://github.com/ActivityWatch", "OPEN_COLLECTIVE:https://opencollective.com/activitywatch", "LIBERAPAY:https://liberapay.com/ActivityWatch", "CUSTOM:https://activitywatch.net/donate/"]
---

aw-watcher-window
=================

Cross-platform window-Watcher for Linux (X11), macOS, Windows.

## How to install

To install the pre-built application, go to https://activitywatch.net/downloads/

To build your own packaged application, run `make package`

To install the latest git version directly from github without cloning, run
`pip install git+https://github.com/ActivityWatch/aw-watcher-window.git`

To install from a cloned version, cd into the directory and run
`poetry install` to install inside an virtualenv. You can run the binary via `aw-watcher-window`.

If you want to install it system-wide it can be installed with `pip install .`, but that has the issue
that it might not get the exact version of the dependencies due to not reading the poetry.lock file.

## Usage

In order for this watcher to be available in the UI, you'll need to have a Away From Computer (afk) watcher running alongside it.
