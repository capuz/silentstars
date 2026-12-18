---
repo: "yukarikaname/openchromecast"
name: "openchromecast"
description: "an open-source Cast V2 receiver for media flinging and playback"
readmeQualityOk: true
url: "https://github.com/yukarikaname/openchromecast"
language: "Rust"
languages: ["Rust", "Kotlin"]
languagePcts: [63, 22]
topics: ["chromecast", "chromecast-receiver", "rust", "google-cast", "castv2"]
stars: 17
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-08-06T06:35:45Z"
lastCommitAt: "2026-12-18T15:05:33Z"
lastReleaseAt: "2026-12-16T08:37:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 85
undervaluedScore: 49
maintainers: ["yukarikaname", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1324838428/7f099644-86a3-4646-83ef-7bcf886a819b"
fundingLinks: ["CUSTOM:https://github.com/yukarikaname/openchromecast#sponsor"]
discussionCount: 0
---

# OpenChromecast

A free, MIT-licensed **Google Cast receiver and sender** for Windows, macOS, Linux and Android. A phone or
another sender flings a media URL to the receiver, which plays it with mpv, VLC or ExoPlayer — and the same
binary can be the sender, so a cast needs no Google app at either end.

It is a media receiver, **not a screen-mirroring app**. Cast tab/screen mirroring uses a different RTP protocol;
see [Open Screen](https://chromium.googlesource.com/openscreen) for that.

## Installation

Download the latest desktop build from [**GitHub Releases**](https://github.com/yukarikaname/openchromecast/releases/latest).

| Platform | Download | Playback |
|---|---|---|
| Windows | `windows-x86_64.zip` for Intel/AMD, `windows-arm64.zip` for Windows on ARM | mpv is bundled |
| macOS | `macos-arm64.app.zip` for Apple Silicon | mpv is bundled when available |
| Linux | `.deb` or `.rpm`, in x86_64 and arm64 variants | mpv is a dependency; VLC is recommended as an alternative |

On Windows and macOS, unpack the archive and start OpenChromecast. On Linux, install the package with your
package manager. The app lives in the **system tray**, not in a terminal window.
