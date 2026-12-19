---
repo: "Riteshp2001/mpvlibAndroid"
name: "mpvlibAndroid"
description: "An Android library wrapper for mpvLib, providing comprehensive media playback capabilities directly in your Android app."
readmeQualityOk: true
url: "https://github.com/Riteshp2001/mpvlibAndroid"
language: "Shell"
languages: ["Shell", "C++", "Kotlin"]
languagePcts: [40, 31, 25]
stars: 17
forks: 15
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 51
recentReleases: 1
createdAt: "2026-04-25T16:27:41Z"
lastCommitAt: "2026-12-18T09:02:55Z"
lastReleaseAt: "2026-09-28T10:36:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 62
maintainers: ["Riteshp2001", "sfan5"]
openGraphImageUrl: "https://opengraph.githubassets.com/c37d58c50a4d8da4bd6dfbc7713857538a6520fd8bea532c5eb4e21f655a7a69/Riteshp2001/mpvlibAndroid"
---

# mpvlib Android

**MpvRx / mpvlibAndroid** — An Android video player library built on mpv.

Looking for the embedded Kodi engine? Its source and releases now live in
[KodiLibAndroid](https://github.com/Riteshp2001/kodilibandroid).

## What is This?

This library brings the full power of mpv to Android — play any video, generate thumbnails, and more. All through a simple Kotlin API.

## Features

### 🎥 Core Video Playback
- Full mpv engine on Android — play virtually any media file
- 200+ formats supported (mp4, mkv, avi, mov, webm, flac, mp3, gif, etc.)
- 15+ network protocols: http, https, rtmp, rtmps, rtp, rtsp, mms, tcp, udp, and more
- Android Surface rendering with hardware acceleration
- SOFA HRTF spatial audio through FFmpeg's libmysofa-powered `sofalizer` filter
- Skip silence like ExoPlayer's, with the `skipsilence` audio filter (`--af=skipsilence`)
- Crossfades between playlist entries (`--audio-crossfade=<seconds>`), also into files a client loads itself (`--audio-crossfade-next`)

### 🖼️ Thumbnail Generation
- Two engines: mpv-based and direct FFmpeg
- Hardware-accelerated with MediaCodec
- Sync, async, and batch modes
- ~50-100ms per thumbnail
