---
repo: "kid941005/hongguo-web"
name: "hongguo-web"
description: "红果短剧网页版：Docker deployment, browser viewing, compatible with 糖葫芦 JS data source interface"
originalDescription: "红果短剧网页版：Docker 部署，浏览器观看，兼容糖葫芦 JS 数据源接口"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kid941005/hongguo-web"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [91]
topics: ["docker", "hls", "hongguo", "nodejs", "self-hosted", "short-drama", "web-player"]
stars: 244
forks: 53
openIssues: 12
closedIssues: 29
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-08T14:33:25Z"
lastCommitAt: "2026-12-29T11:26:48Z"
lastReleaseAt: "2026-11-11T02:08:07Z"
status: "newborn"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 87
undervaluedScore: 31
maintainers: ["kid941005", "never88gone"]
openGraphImageUrl: "https://opengraph.githubassets.com/65d9e4a3f9b22f3efaa5e596ad5d659cce524d8b9a35b586551db60812627b2d/kid941005/hongguo-web"
---

# 红果 · 网页版

> For personal study and personal use only. Content copyrights belong to their respective platforms. Do not use for commercial distribution.

---

## Why this project

The 红果 web version is nearly impossible to watch directly: playback URLs must be signed on the fly, videos are CENC-encrypted, and quality levels mix HEVC / VVC / H.264. This project moves all of that complexity to the server side, so the browser only sees an ordinary website.

- **Ready to use out of the box.** One container, one port, with the 红果 source built in. No extra player or proxy configuration is needed.
- **Server-side fallback.** Signed URL resolution, CENC chunk decryption, Range forwarding, HLS manifest rewriting, and VVC / HEVC transcoding all happen inside the container, so the frontend receives standard HLS / MP4.
- **Extensible third-party sources.** 糖葫芦-format JS sources can be imported directly. Playback routes support "direct-first / proxy-first" modes and automatically fall back to this site's proxy when the origin's CORS or hotlink protection fails.
