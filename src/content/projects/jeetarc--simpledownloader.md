---
repo: "jeetarc/SimpleDownloader"
name: "SimpleDownloader"
description: "A modern Android download manager library designed to simplify complex file downloading behind a simple API"
readmeQualityOk: true
url: "https://github.com/jeetarc/SimpleDownloader"
homepage: "https://www.reddit.com/r/SimpleDownloader/"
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
lastCommitAt: "2026-12-07T16:51:44Z"
lastReleaseAt: "2026-12-07T13:34:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 71
maintainers: ["jeet-012"]
openGraphImageUrl: "https://opengraph.githubassets.com/77f3f87efc7582f20750eb448ad591b1aac4726064d94e6ac3aec573a1f87f9e/jeetarc/SimpleDownloader"
discussionCount: 9
promoted: true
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
