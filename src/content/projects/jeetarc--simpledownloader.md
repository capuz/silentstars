---
repo: "jeetarc/SimpleDownloader"
name: "SimpleDownloader"
description: "A modern Android download manager library designed to simplify complex file downloading behind a simple API"
readmeQualityOk: true
url: "https://github.com/jeetarc/SimpleDownloader"
homepage: "https://jeetarc.github.io/SimpleDownloader"
language: "Java"
languages: ["Java"]
languagePcts: [94]
topics: ["android-downloader", "database", "downloader", "scoped-storage", "android", "simpledownloader", "kotlin", "modan", "java", "android-library"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-05-17T17:14:05Z"
lastCommitAt: "2026-12-21T06:02:10Z"
lastReleaseAt: "2026-12-07T13:34:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 68
maintainers: ["jeet-012"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d15750fc454bd1149891fe53b5e5c2116f5ff083503b1b59b1dc6828a941540/jeetarc/SimpleDownloader"
discussionCount: 10
promoted: true
postedAt: "2026-12-08T13:56:08.127Z"
---

# SimpleDownloader

SimpleDownloader is an all-in-one Android file downloader library. It handles the parts that usually make downloading difficult: queues, concurrent downloads, pause and resume, unstable networks, scoped storage, task persistence, foreground, notifications, progress updates, etc.

**A simple API:**

```java
DownloadTask task = SimpleDownloader.getInstance(context)
    .startDownload(DownloadRequest.from(folderPath, FileName.AUTO, fileUrl));
```

**Screenshots:**

**Sample APK to test:**
[SimpleDownloader-sample-1.1.0.apk](https://github.com/jeetarc/SimpleDownloader/releases/download/1.1.0/SimpleDownloader-1.1.0.apk)
