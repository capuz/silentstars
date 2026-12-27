---
repo: "Xslx98/LRReader"
name: "LRReader"
description: "An Android client for LANraragi"
originalDescription: "An Android client for LANraragi"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Xslx98/LRReader"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [97]
stars: 14
forks: 0
openIssues: 2
closedIssues: 42
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-25T09:00:34Z"
lastCommitAt: "2026-12-27T15:42:07Z"
lastReleaseAt: "2026-04-07T05:13:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 56
maintainers: ["Xslx98"]
openGraphImageUrl: "https://opengraph.githubassets.com/97b7dee7ef2b094dcd91a9fd69e148f41a13ef939b37b8980b6c3a82cfa02df2/Xslx98/LRReader"
---

# LR Reader

**Simplified Chinese** | [English](https://github.com/Xslx98/LRReader/blob/HEAD/README.en.md)

LR Reader is an Android client for [LANraragi](https://github.com/Difegue/LANraragi): browse, read, and download comics from your own server on your phone. The reader uses the GL rendering framework from EhViewer, decoding and intelligently preloading pages as needed.

## 📥 Download

Download the latest APK from [GitHub Releases](https://github.com/Xslx98/LRReader/releases). The installation package is only available for the arm64-v8a architecture and requires Android 9 or later. After installation, the app checks for and installs future updates on its own.

To verify that the installation package has not been modified, you can use `apksigner` from the Android SDK build-tools to check the signing certificate:

```
apksigner verify --print-certs LRReader-vX.Y.Z-arm64.apk
```

The SHA-256 digest in the output should match the following string (the output is lowercase, without colons):

`FA:C9:3B:C9:78:5A:35:B4:6D:33:96:87:29:93:34:81:AB:EC:50:E0:32:84:30:74:91:E8:C0:ED:11:D7:21:A8`
