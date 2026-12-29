---
repo: "robbrazier/readflow"
name: "readflow"
description: "Track your Kobo reads on Anilist.co and Hardcover.app using Calibre-Web and Calibre databases"
readmeQualityOk: true
url: "https://github.com/robbrazier/readflow"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["anilist", "calibre", "calibre-web", "hardcover", "kobo"]
stars: 23
forks: 2
openIssues: 1
closedIssues: 9
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-10-28T13:13:44Z"
lastCommitAt: "2026-12-29T17:06:58Z"
lastReleaseAt: "2025-04-23T19:31:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 51
maintainers: ["robbrazier"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e7a88cfc9065194480442523b6eb599bf3a62378a69f0b803b83378223cd5c7/robbrazier/readflow"
discussionCount: 0
---

# readflow

Track your Kobo reads on Anilist and Hardcover using Calibre-Web and Calibre databases

## Pre-Requisites for this to actually be useful

Admittedly this is quite a niche tool. It's only really useful in the following scenario:

1. You own a Kobo eReader
2. You store all of your books in a [Calibre](https://calibre-ebook.com/) library
3. You run a [Calibre-Web](https://github.com/janeczku/calibre-web) or [Calibre-Web-Automated](https://github.com/crocodilestick/calibre-web-automated) server
4. You have configured your Kobo eReader to use the [Calibre-Web](https://github.com/janeczku/calibre-web/wiki/Kobo-Integration)/[Calibre-Web-Automated](https://calibre-web-automated.org/docs/devices/kobo/) Kobo Integration as the API endpoint

## Installation

1. Download the [GitHub Release binaries](https://github.com/RobBrazier/readflow/releases/latest)
compiled for MacOS, Linux and Windows (arm64, amd64 and i386)
2. Install with `go install`

    ```bash
    go install github.com/RobBrazier/readflow@latest
    ```
