---
repo: "RaduTek/YTMusicDL"
name: "YTMusicDL"
description: "Command line tool to download music from YT Music with appropriate metadata."
readmeQualityOk: true
url: "https://github.com/RaduTek/YTMusicDL"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["downloader", "m4a", "mp3", "music", "music-tag", "opus", "python", "python3", "yt-dlp", "ytmusicapi"]
stars: 24
forks: 1
openIssues: 4
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-10-28T07:09:19Z"
lastCommitAt: "2026-12-26T20:50:55Z"
lastReleaseAt: "2025-07-15T07:35:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 38
maintainers: ["RaduTek"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc6c05cac380ba429cf73e9701d85b28198742f417af8ea60c4b80124fb0effa/RaduTek/YTMusicDL"
---

[//]: # "# YTMusicDL"

**This branch is for version 2.0, where the app is moving from a simple script to an object based design.**

Command line tool to download music from YT Music with appropriate metadata.

**Note:** This tool is still in its infancy, expect bugs. Please report any issues encountered with this tool.

## Setup

`ytmusicdl` is easy to set up and has been tested on Windows and Linux. Make sure the prerequisites listed below are installed on your system.

### Prerequisites:

- **Python** 3.13+ [(Official Website)](https://www.python.org/downloads/)
- **FFmpeg** (required by `yt-dlp`)
  - **For Windows**: must be added to `%PATH%` [(Recommended: yt_dlp provided builds - GitHub)](https://github.com/yt-dlp/FFmpeg-Builds)
  - **For Linux**: Install from your package manager
- **Deno** [(Official Website)](https://deno.com/) (used by `yt-dlp` to solve YouTube's JavaScript challenges, must be in `PATH`)
  - Without it, some formats may be missing and downloads may fail with `HTTP Error 403: Forbidden`

The required Python packages are installed automatically by `pip`:
