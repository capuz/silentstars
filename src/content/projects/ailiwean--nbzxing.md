---
repo: "ailiwean/NBZxing"
name: "NBZxing"
description: "🔥 The best open-source QR code scanner of 2020, fully optimized, highly recommended!! Supports many codes that the standard zxing cannot scan, just use it!! 🔥"
originalDescription: "🔥 2020年最好用的开源扫码，全方位优化，强烈推荐！！ 支持多种常规zxing无法扫出的码，用就完了！！ 🔥"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ailiwean/NBZxing"
language: "Java"
languages: ["Java"]
languagePcts: [97]
topics: ["camera", "zxing", "camera2", "scan", "qrcode", "barcode"]
stars: 305
forks: 53
openIssues: 13
closedIssues: 36
watchers: 14
contributors: 1
recentReleases: 0
createdAt: "2019-05-31T16:51:31Z"
lastCommitAt: "2026-12-14T09:42:22Z"
lastReleaseAt: "2020-07-20T06:09:27Z"
status: "thriving"
tags: ["legacy_hero", "under_pressure"]
healthScore: 95
undervaluedScore: 20
maintainers: ["ailiwean"]
openGraphImageUrl: "https://opengraph.githubassets.com/5779da1a858d7fa41bcd8cd32db7a7d136b3426ed59ba1430bdac4c3c6e995ff/ailiwean/NBZxing"
---

## Preferably use Huawei's unified scanning (even more powerful than WeChat😲). This library will not receive major changes or upgrades in the future, but I will still handle issues promptly if they occur

#  NBZxing
 A stable and complete scanning library. It can be integrated with just a few lines of code, perfectly adapts to various resolutions without stretching, and supports a pluggable, customizable UI.
  
# Highlights #  
       
 - Based on and optimized from google-cameraView, tested on a large number of device models, can start and stop the camera stably and smoothly
 - Scanning implemented separately with Camera2 and Camera1; higher versions use Camera2 by default, lower versions use Camera1, and if Camera2 fails to start, it falls back to Camera1
 - Grayscale algorithm processing, can handle some special-scenario QR codes and is extensible
 - Custom detector supports recognition of irregular QR codes such as those without white borders
 - Modified zxing source code, thoroughly solves the problem of complex QR codes producing a bunch of irrelevant digits when scanned
 - Possibly the most complete landscape/portrait switching for scanning currently available; different…
