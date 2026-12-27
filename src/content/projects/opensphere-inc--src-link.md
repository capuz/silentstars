---
repo: "OPENSPHERE-Inc/src-link"
name: "src-link"
description: "Transmit cleanfeed OBS to OBS, switching ton of video streams on your OBS without complicated setup."
readmeQualityOk: true
url: "https://github.com/OPENSPHERE-Inc/src-link"
homepage: "https://src-link.live"
language: "HTML"
languages: ["HTML", "C++"]
languagePcts: [76, 21]
topics: ["obsstudio", "srt", "live-streaming", "obs", "obs-plugin"]
stars: 12
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2024-08-22T06:19:31Z"
lastCommitAt: "2026-12-27T16:43:15Z"
lastReleaseAt: "2025-02-17T05:09:03Z"
status: "thriving"
tags: ["hidden_gem", "funded", "community_hub"]
healthScore: 90
undervaluedScore: 35
maintainers: ["hanatyan128"]
openGraphImageUrl: "https://opengraph.githubassets.com/2779073a3487daeb2e6e2cb268d745fab3a7d9c86d3005f5c89c037a119a1dd4/OPENSPHERE-Inc/src-link"
fundingLinks: ["GITHUB:https://github.com/OPENSPHERE-Inc"]
discussionCount: 25
---

# SRC-Link (The OBS Studio Plugin)

[日本語はこちら](https://github.com/OPENSPHERE-Inc/src-link/blob/HEAD/README_ja.md)

> #### Notice of Service Termination​
> 
> - SRC-Link will end its service at 2026/12/29 00:00 (JST).

[<img src="https://raw.githubusercontent.com/OPENSPHERE-Inc/src-link/HEAD/src-link_usage_image.jpg" />](https://github.com/OPENSPHERE-Inc/src-link/blob/HEAD/src-link_usage_image.jpg)

## Concept

The basic concept of the [OBS Studio](https://obsproject.com/) plug-in SRC-Link (Secure Reliable Controllable Link) is to turn OBS into a powerful video 
transmitter and receiver.

OBS Studio offers a wide variety of inputs. There is an excellent game capture feature (unfortunately there is a little compatibility issue in OBS 31,
but I expect it will be fixed in time).
There are effects, overlays, and compositing capabilities. They can be enhanced with plug-ins. And since it is open source, OBS itself can be improved.

What it doesn't have is the ability to send out multiple streams in a reliable manner and manage connections, which SRC-Link provides.

SRC-Link is used with the web service [SRC-Link Control Panel](https://src-link.live/introduction).

**Key features**
