---
repo: "Dushiqi1987/dsh-sweeper"
name: "dsh-sweeper"
description: "DSH plugin: audit and safely clean up what tool execution leaves behind in your sessions. Report-only by default, everything removable is restorable."
originalDescription: "DSH plugin: audit and safely clean up what tool execution leaves behind in your sessions. Report-only by default, everything removable is restorable."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Dushiqi1987/dsh-sweeper"
homepage: "https://github.com/Dushiqi1987/dsh-sweeper"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [86]
topics: ["cleanup", "deepseek-harness", "disk-usage", "dsh", "dsh-plugin"]
stars: 113
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-19T08:32:17Z"
lastCommitAt: "2026-12-18T22:24:40Z"
lastReleaseAt: "2026-11-21T21:27:01Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 90
undervaluedScore: 34
maintainers: ["Dushiqi1987"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c4cde3f26d65ffd938ced14448ec94abb39eb6a9c775ba2459af35e8046ebb7/Dushiqi1987/dsh-sweeper"
---

# dsh-sweeper

Cleans up temporary files, caches, and junk left behind by conversations to free up disk space (often called "clearing memory," but it actually cleans files on disk and does not touch process memory).
Statically scans tool artifacts in past sessions and displays them in two tiers. You check the items you want, then click "Clean selected" to batch-move them to the plugin's recycle bin, where they can be restored at any time.

## Feedback

The top right of the settings page has "★ Give a star," and the bottom of the page has "Report a problem or suggestion." Both link to GitHub. After installing, if you run into anything wrong, just open an issue. I'd rather know where it misjudged than know the download count.

## Screenshots

All three use real data (46 sessions, 16,400 tool calls, real responses from the model `deepseek-v4.1-flash`), not mockups.

**Scan results**: The two tiers are shown separately. The indiscriminate-deletion tier has one-click cleanup, and the rest are checked item by item.
