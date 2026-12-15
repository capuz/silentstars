---
repo: "jimm98y/SharpRTSPtoWebRTC"
name: "SharpRTSPtoWebRTC"
description: "A C# implementation of the RTSP to WebRTC gateway that allows you to stream RTSP from various sources to the web browser. Supports H264, H265 and AV1 re-streaming. Audio transcoding from AAC to Opus is also supported."
readmeQualityOk: true
url: "https://github.com/jimm98y/SharpRTSPtoWebRTC"
language: "C#"
languages: ["C#"]
languagePcts: [92]
topics: ["aac", "h264", "h265", "rtsp", "streaming", "webrtc", "netstandard20", "av1", "opus", "net10"]
stars: 107
forks: 16
openIssues: 0
closedIssues: 19
watchers: 6
contributors: 2
recentReleases: 0
createdAt: "2023-04-07T13:37:40Z"
lastCommitAt: "2026-12-15T23:33:18Z"
lastReleaseAt: "2025-05-28T20:38:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 47
maintainers: ["jimm98y"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1b6a3520517670d29979266c7990ffa71b76b5241555eae8d682afd97764fd2/jimm98y/SharpRTSPtoWebRTC"
---

# SharpRTSP to WebRTC
This is a bridge in between RTSP and WebRTC implemented in C#. It can take any H264/H265/AV1/VP9/VP8 RTSP stream and feed it through WebRTC to the web browser. It does not perform
any video transcoding which makes it lightweight and portable. It does support audio transcoding from AAC to Opus, all implemented in C# for .NET Standard 2.0, .NET Framework 4.7.2, .NET 10 and .NET 11 without any native dependencies.

## What can it do?
- Re-stream H264/H265/AV1/VP9/VP8 RTSP from any source to the web browser
- Stream aggregation - there is only a single session in between the gateway and the RTSP source, no matter how many users are watching the stream
- Transcode AAC audio to Opus with a small latency in audio

## Compatibility
Because no video transcoding is being performed, the web browsers must support decoding of the source video codecs in WebRTC.

### H264
This should be supported by the majority of web browsers as it is among the codecs required by WebRTC. There might be an exception for Firefox on Android according to this: https://developer.mozilla.org/en-US/docs/Web/Media/Formats/WebRTC_codecs.
