---
repo: "KevCui/animepahe-dl"
name: "animepahe-dl"
description: ":arrow_down: animepahe anime downloader"
readmeQualityOk: true
url: "https://github.com/KevCui/animepahe-dl"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["animepahe", "animepahe-downloader", "batch-download", "bash-script", "download-anime-episodes", "anime"]
stars: 183
forks: 39
openIssues: 0
closedIssues: 103
watchers: 10
contributors: 9
recentReleases: 0
createdAt: "2020-03-07T14:38:12Z"
lastCommitAt: "2026-12-12T21:26:07Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 77
undervaluedScore: 24
maintainers: ["KevCui", "gyanesh94"]
openGraphImageUrl: "https://opengraph.githubassets.com/53dceda2033d9248ad1aab871b6fec094a0fed4c293acf2aa9c3226d480d2fd9/KevCui/animepahe-dl"
---

# animepahe-dl

> Download anime videos from [animepahe](https://animepahe.pw/) in terminal

## Table of Contents

- [Dependency](#dependency)
  - [./animepahe-dl.sh](#animepahe-dlsh)
  - [./getcf.js](#getcfjs)
- [How to use](#how-to-use)
  - [Auto configuration](#auto-configuration)
  - [Manual configuration](#manual-configuration)
  - [Usage](#usage)
  - [Example](#example)
- [Disclaimer](#disclaimer)

## Dependency

### ./animepahe-dl.sh

- [jq](https://stedolan.github.io/jq/)
- [fzf](https://github.com/junegunn/fzf)
- [yt-dlp with curl_cffi](https://github.com/yt-dlp/yt-dlp#impersonation): `pip install "yt-dlp[default,curl-cffi]"`
- [curl-impersonate](https://github.com/lexiforest/curl-impersonate)

### ./getcf.js

- [playwright-core](https://github.com/microsoft/playwright)
- [camoufox](https://www.npmjs.com/package/camoufox)

## How to use

### Auto configuration

1. Install dependencies:

```bash
npm install camoufox playwright-core
npx camoufox fetch
```

2. Run `./getcf.js` to generate new `config.json` file
