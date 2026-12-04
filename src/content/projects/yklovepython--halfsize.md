---
repo: "YKLovePython/halfsize"
name: "halfsize"
description: "Compress, shrink or reduce any video (MP4, MOV, MKV) to a target size limit for Discord (10 MB), WhatsApp (16 MB), WeChat (20 MB) and for email attachments (18 MB). A local CLI for video compression with FFmpeg: single .exe on Windows, or npm. Two-pass encoding, HDR tone-mapping, and VMAF/SSIM prove the quality held."
readmeQualityOk: true
url: "https://github.com/YKLovePython/halfsize"
homepage: "https://YKLovePython.github.io/halfsize/"
language: "HTML"
languages: ["HTML", "JavaScript"]
languagePcts: [72, 26]
topics: ["cli", "ffmpeg", "target-size", "video-compression", "windows", "compress-video", "discord", "wechat", "whatsapp", "email-attachment"]
stars: 154
forks: 10
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-03T17:19:24Z"
lastCommitAt: "2026-12-04T19:54:06Z"
lastReleaseAt: "2026-11-15T22:10:28Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 30
maintainers: ["YKLovePython"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1444606629/760e612f-4d49-49f3-9190-e6a74f85e788"
---

npm and the installer entirely. CLI, local web app and MCP server in one file.

---

WeChat and Discord both stop at **20 MB**. Email is about the same.
So you open a video editor, guess a bitrate, export, look at the file size, export again,
and you still don't know how much worse the picture got.

`halfsize` turns that into one command:

```bash
npx halfsize wedding.mp4 --to 25mb
```

It works out the bitrate, picks a resolution that fits, encodes twice, then measures the result
with **SSIM** and **VMAF** so you can see what the compression cost.

```
  halfsize 0.2.0

  source.mp4
  23.2 MB  8s  1920x1080  30.00 fps  h264

  target     2.00 MB
  plan       H.264  960x540  1.81 Mbps  audio 128 kbps  2-pass
  scale      1920x1080 -> 960x540
  estimate   1.94 MB  (12x smaller)
  output     source.2mb.mp4

  measuring quality                                        done in 1s

  23.2 MB  ->  1.99 MB   12x smaller   0.4% under target
  VMAF 84.4   SSIM 0.968   slight softening

  -> C:\Videos\source.2mb.mp4
```

## Why this exists

Making a video smaller is easy. Making it land just under 20 MB, and telling you what that cost
in quality, is still done by hand.
