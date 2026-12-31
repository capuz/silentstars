---
repo: "rroller/media-roller"
name: "media-roller"
description: "A self hosted server to download videos from social media with an iOS shortcut for on-click saving to camera roll"
readmeQualityOk: true
url: "https://github.com/rroller/media-roller"
language: "Go"
languages: ["Go"]
languagePcts: [67]
topics: ["golang", "youtube-dl", "ffmpeg", "media", "social-media"]
stars: 131
forks: 17
openIssues: 3
closedIssues: 11
watchers: 7
contributors: 6
recentReleases: 10
createdAt: "2020-02-03T03:05:45Z"
lastCommitAt: "2026-12-31T11:25:48Z"
lastReleaseAt: "2026-12-31T10:57:23Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 89
undervaluedScore: 45
maintainers: ["rroller", "ajh13"]
openGraphImageUrl: "https://opengraph.githubassets.com/124a38d59838019612dec6cf46ca60230f67c469018e41a302c4bdd858144772/rroller/media-roller"
---

# Media Roller
Download videos, MP3 audio, images, animated GIFs and Reddit galleries from your phone or browser.
Paste a link into the web form to preview and save the file, or send the link
to the API from a shortcut. Videos default to MP4. Images keep their original format.

Media Roller checks for [yt-dlp](https://github.com/yt-dlp/yt-dlp) nightly
updates on startup and every 12 hours by default. Docker verifies each
nightly before switching versions. The About page shows the active version.

Open **About** to see the Media Roller release, Git commit, UTC build date
and Alpine Linux version (on Alpine). Local builds show Development.
Dependency warnings explain which features may be affected. Checks run
when you open About and are cached for 30 seconds or until yt-dlp changes
version. The home page does not run these checks.

Note: This was written to run on a home network and should not be exposed to public traffic. There's no auth.
