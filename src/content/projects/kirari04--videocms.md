---
repo: "Kirari04/videocms"
name: "videocms"
description: "A self-hosted Content Management System for your videos."
readmeQualityOk: true
url: "https://github.com/Kirari04/videocms"
homepage: "https://videocms-docs.vercel.app/"
language: "Go"
languages: ["Go"]
languagePcts: [90]
topics: ["backend", "go", "golang", "video", "video-cms", "video-player", "video-processing", "video-on-demand", "vod"]
stars: 41
forks: 5
openIssues: 24
closedIssues: 27
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2023-02-25T22:43:41Z"
lastCommitAt: "2026-12-12T21:26:24Z"
lastReleaseAt: "2026-06-28T17:29:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 86
undervaluedScore: 54
maintainers: ["Kirari04", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3abb2c47312df6019f79bb2a6b5bed42c4317d1f734f350f058eb52737dae5a/Kirari04/videocms"
---

# Video-CMS 🎬

A self-hosted Content Management System for your videos. 🎞️

## Features ✨

- **🔗 Public Video Links:** Videos are public by default through unlisted UUID links; anyone with a link can watch without an account.
- **🏠 Self-host:** Host VideoCMS using Docker on your own hardware.
- **✍️ Pretty Subtitles:** Subtitles are stored as softsubs in the ASS format to preserve styling and save storage.
- **⚡ HLS Multi-Quality:** Videos are converted into multiple qualities to ensure smooth playback for different connection speeds.
- **🔊 Multi-Audio:** The player supports multiple audio tracks that are not stored inside the video, saving storage space.
- **🚀 Fast Chunked Upload:** Allows the server to be behind a proxy without requiring high maximum post limits.
- **📦 Configurable Downloads:** Viewers can choose a ready quality and download MP4 with one audio track, or MKV with selectable audio and subtitle tracks. The server assembles the result without re-encoding.
- **🗄️ Storage Pools:** Keep local storage as the default or route new uploads across S3-compatible buckets and SFTP folders from the admin UI.
