---
repo: "web-platform-tests/wpt.fyi"
name: "wpt.fyi"
description: "web-platform-tests dashboard"
readmeQualityOk: true
url: "https://github.com/web-platform-tests/wpt.fyi"
homepage: "https://wpt.fyi/"
language: "JavaScript"
languages: ["JavaScript", "Go"]
languagePcts: [57, 33]
topics: ["wpt", "web-platform-tests", "web", "hacktoberfest"]
stars: 245
forks: 142
openIssues: 282
closedIssues: 980
watchers: 16
contributors: 59
recentReleases: 0
createdAt: "2018-04-10T09:12:55Z"
lastCommitAt: "2026-12-10T17:46:24Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "fork_magnet"]
healthScore: 95
undervaluedScore: 44
maintainers: ["DanielRyanSmith", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7975684628eb42d004fb09ef424daa1392790f2506b18d0e274826ead812e375/web-platform-tests/wpt.fyi"
---

# [web-platform-tests dashboard](https://wpt.fyi/) 📈

wpt.fyi is a dashboard of cross-browser results for [web-platform-tests](https://github.com/web-platform-tests/wpt), the data for which is uploaded by external services, primarily from various CI integrations in the wpt repo.

**Backend**: An [App Engine app](https://github.com/web-platform-tests/wpt.fyi/blob/HEAD/webapp/) for storing test run metadata and serving HTML

**Frontend**: [Polymer elements](https://github.com/web-platform-tests/wpt.fyi/blob/HEAD/webapp/components/) for loading and visualizing test results

## Using the data

All test result data is public. Please use our APIs to explore the data. For example, use the [results API](https://github.com/web-platform-tests/wpt.fyi/blob/HEAD/api/README.md#apiresults) to download result summaries, and use the [runs API](https://github.com/web-platform-tests/wpt.fyi/blob/HEAD/api/README.md#apiruns) to query runs and their metadata, which include links to other data like raw full reports.
