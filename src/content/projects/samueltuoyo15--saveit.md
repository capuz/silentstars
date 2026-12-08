---
repo: "samueltuoyo15/SaveIt"
name: "SaveIt"
description: "Download videos, audios and photos from tons of apps. You just paste a link, and it handles all the heavy lifting of finding the right video formats and letting you download them directly."
readmeQualityOk: true
url: "https://github.com/samueltuoyo15/SaveIt"
homepage: "https://saveit.pxxl.pro"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["golang", "htmx"]
stars: 46
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-10-28T11:21:01Z"
lastCommitAt: "2026-12-08T18:04:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 46
maintainers: ["samueltuoyo15"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ba26ec14f98f4d57a1a3ad7cde1b1d21d565337556422617196f98fad436523/samueltuoyo15/SaveIt"
---

# SaveIt: Reliable Video, Audio & Photo Downloader

Download videos, audios and photos from tons of apps. You just paste a link, and it handles all the heavy lifting of finding the right video formats and letting you download them directly. No complicated software to install on your computer, just a simple web interface that gets the job done.

## Installation

To get SaveIt up and running on your local machine, follow these steps.

### Clone the Repository

First, grab a copy of the project:

```bash
git clone https://github.com/samueltuoyo15/SaveIt.git
cd SaveIt
```

### With Docker Compose (Recommended)

This is the easiest way to run SaveIt, as it handles all dependencies like Redis and `yt-dlp`.

```bash
docker compose up --build -d
```

Once the containers are running, you can access the application in your browser at `http://localhost:5000`.

### Without Docker

If you prefer to run it directly, you'll need Go 1.24+, `yt-dlp`, `ffmpeg`, and a running Redis instance installed on your system.
