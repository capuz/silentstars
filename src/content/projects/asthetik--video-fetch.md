---
repo: "asthetik/video-fetch"
name: "video-fetch"
description: "video fetch(影取) — lightweight desktop video downloader for Bilibili (Tauri + yt-dlp)"
originalDescription: "video fetch(影取) — lightweight desktop video downloader for Bilibili (Tauri + yt-dlp)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/asthetik/video-fetch"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [58, 27]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-26T06:38:37Z"
lastCommitAt: "2026-12-17T05:29:10Z"
lastReleaseAt: "2026-08-29T15:40:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 59
maintainers: ["asthetik", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a60a2599527accc5198b141e0d4d5f97b0667157175ef8f4e6a117bd4d48bf86/asthetik/video-fetch"
---

# Video Fetch

Video Fetch（影取）is a lightweight desktop video downloader that supports public content from Bilibili (B站) and YouTube (single videos, playlists, and channels). Paste a link and download with one click.

## What it can do

- Paste a Bilibili or YouTube single-video link to automatically list the available quality levels. Choose one and download.
- Paste a YouTube playlist or channel link (`/videos`, `/shorts`, `/streams`) to list the videos, then check the ones you want across pages and download them in batch. Only anonymous public content is supported; logged-in, private, members-only, and live content is not supported yet.
- YouTube supports video or audio-only (m4a / mp3) downloads for public single videos, playlists, and channels; content that requires login, is private, is members-only, or is live is not supported yet.
- For Bilibili multi-part (multi-episode) videos, check the episodes you want and download them all at once.
- Paste an UP主 (uploader) space link to list all their uploads. You can search, sort, check items across pages, and add them to the download queue in one go.
- Supports two modes, "Video" and "Audio only".
