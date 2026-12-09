---
repo: "jeetarc/SimpleDownloader"
name: "SimpleDownloader"
description: "A modern Android download manager library designed to simplify complex file downloading behind a simple API"
readmeQualityOk: true
url: "https://github.com/jeetarc/SimpleDownloader"
language: "Java"
languages: ["Java"]
languagePcts: [94]
topics: ["android-downloader", "database", "downloader", "scoped-storage", "android", "simpledownloader", "kotlin", "modan", "java", "android-library"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-05-17T17:14:05Z"
lastCommitAt: "2026-12-08T18:42:34Z"
lastReleaseAt: "2026-12-07T13:34:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 67
maintainers: ["jeet-012"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a340aa888bd05dbf47567d3c9bb3a2fa58027b1f751749f6223274067857b4c/jeetarc/SimpleDownloader"
discussionCount: 9
promoted: true
postedAt: "2026-12-08T13:56:08.127Z"
---

# SimpleDownloader

SimpleDownloader is an Android file downloader library. It handles the parts that usually make downloading difficult: queues, concurrent downloads, pause and resume, unstable networks, scoped storage, task persistence, foreground, notifications, progress updates, etc.

**A simple API:**

```java
DownloadTask task = SimpleDownloader.getInstance(context)
    .startDownload(DownloadRequest.from(folderPath, FileName.AUTO, fileUrl));
```

**Screenshots:**

**Sample APK to test:**
[SimpleDownloader-sample-1.1.0.apk](https://github.com/jeetarc/SimpleDownloader/releases/download/1.1.0/SimpleDownloader-1.1.0.apk)
