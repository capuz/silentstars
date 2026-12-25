---
repo: "deepch/RTSPtoImage"
name: "RTSPtoImage"
description: "RTSP to a JPEG still or an MJPEG stream. One Go binary, no ffmpeg."
readmeQualityOk: true
url: "https://github.com/deepch/RTSPtoImage"
language: "Go"
languages: ["Go"]
languagePcts: [66]
topics: ["golang", "ip-camera", "jpeg", "mjpeg", "rtsp", "video-streaming"]
stars: 49
forks: 14
openIssues: 1
closedIssues: 9
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2021-03-21T18:11:14Z"
lastCommitAt: "2026-12-25T09:59:26Z"
lastReleaseAt: "2026-12-06T15:52:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 72
undervaluedScore: 47
maintainers: ["deepch", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fcd6b2c7e0b01691c44526e77130a564f48bcb36b1db16f81478c9277c7752e9/deepch/RTSPtoImage"
---

# RTSPtoImage

Turn RTSP cameras into pictures: a live MJPEG stream for any `<img>` tag,
a JPEG snapshot URL, and a poster file on disk that stays current. The
server decodes H.264 and H.265 with FFmpeg's libavcodec and encodes JPEG
at the rate you choose.

> Live video with sound: [RTSPtoWebRTC](https://github.com/deepch/RTSPtoWebRTC),
> [RTSPtoWSMP4f](https://github.com/deepch/RTSPtoWSMP4f),
> [RTSPtoHLS](https://github.com/deepch/RTSPtoHLS).

  &nbsp;

- **MJPEG** at `/stream/mjpeg/{name}`: works in every browser, in
  `<img src>`, Home Assistant, OBS, dashboards and old devices, without
  JavaScript.
- **Snapshots** at `/stream/snapshot/{name}`: one current JPEG, for
  scripts, bots, thumbnails and machine learning.
- **Posters** in `posters/{name}.jpg`, refreshed every 10 s, for web
  servers that only serve files.
- **H.264 and H.265**, any resolution and pixel format FFmpeg decodes
  (4:2:0, 4:2:2, 10-bit).
- **Cheap when idle.** A stream is fully decoded only while somebody
  watches; for posters only key frames are decoded.
- **Viewer** with camera list, play by URL, grid, frame rate, embed mode.
