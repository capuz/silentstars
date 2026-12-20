---
repo: "Kane610/axis"
name: "axis"
description: "Python library enabling easy communication with Axis devices and its metadatastream"
readmeQualityOk: true
url: "https://github.com/Kane610/axis"
language: "Python"
languages: ["Python"]
languagePcts: [69]
topics: ["hacktoberfest", "hacktoberfest2021", "homeassistant-integration"]
stars: 41
forks: 17
openIssues: 12
closedIssues: 34
watchers: 5
contributors: 10
recentReleases: 0
createdAt: "2017-04-10T20:33:37Z"
lastCommitAt: "2026-12-20T14:55:41Z"
lastReleaseAt: "2017-10-09T20:39:27Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 94
undervaluedScore: 56
maintainers: ["Kane610", "dependabot[bot]", "Mo3he"]
openGraphImageUrl: "https://opengraph.githubassets.com/500cb0bbd1777676124c6d4d49152464f28c61d1be69f2939a78cbd298de92b0/Kane610/axis"
fundingLinks: ["GITHUB:https://github.com/Kane610"]
---

# axis

Python library for reading information, controlling features, and receiving
events from Axis Communications devices, with a command line and web client
developed in the same repository.

## Library and application boundaries

The repository holds two projects:

| Path | What it is | Published |
|------|------------|-----------|
| `axis/` | The device library, used by Home Assistant and other integrations | Yes, as `axis` on PyPI |
| `frontend/` | The `axis` command line and web client, built on the library | No |

`pip install axis` installs only the library. The app is developed and run from
this repository; see [Command-line interface](#command-line-interface).
Home Assistant and other integrations can continue using `AxisDevice`,
configuration, handlers, models, events, and transport directly. Their public
imports and handler initialization phases are unchanged.
