---
repo: "RikaCelery/XhRec"
name: "XhRec"
description: "Live recorder for XHamsterLive (StriptChat)"
readmeQualityOk: true
url: "https://github.com/RikaCelery/XhRec"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [73]
topics: ["adult-videos", "adults", "downloader", "recorder", "stream", "stripchat"]
stars: 109
forks: 17
openIssues: 6
closedIssues: 98
watchers: 4
contributors: 3
recentReleases: 1
createdAt: "2025-08-28T04:00:19Z"
lastCommitAt: "2026-12-28T16:16:04Z"
lastReleaseAt: "2026-12-26T15:57:14Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 43
maintainers: ["RikaCelery", "mrahab4t", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/21a7ee4839bbffaa91f887bad4218678a2ac6c03234589df4230d8cbc10b1894/RikaCelery/XhRec"
---

# XhREC

[简体中文](https://github.com/RikaCelery/XhRec/blob/HEAD/README_zh-CN.md)

XhRec is a Kotlin/JVM live-stream recorder built on the 2.x platform framework: per-room access
policy and accounts, pluggable platform adapters, ordered recording, post-processing, a WebUI, and
Prometheus metrics. The repository ships two components: **XhRec**, the recorder, and
**[XhCut](#xhcut--the-cutter)**, a remote rough-cut tool for the recordings it produces.

> **XhRec 2.x is not a drop-in upgrade of a 1.x install.** Room configuration moved from
> `list.conf` to the versioned `rooms.json` catalog; `users.txt` became per-platform account entries;
> `xhrec.json` was split between `rooms.json`, per-platform config files and, for paid-show
> accounting, `payments.json`. None of the 1.x files are imported automatically. See
> [Migration from 1.x](#migration-from-1x).

## Quick Start

Requirements: JDK 17 and the Gradle wrapper (`./gradlew`). XhCut's optional container additionally
needs ffmpeg on the recording host.

```shell
./gradlew build
java -jar build/libs/XhRec-all.jar
```
