---
repo: "wnhhh/iptv-list"
name: "iptv-list"
description: "IPTV live stream sources"
originalDescription: "iptv直播源"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wnhhh/iptv-list"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-02T01:45:36Z"
lastCommitAt: "2026-12-20T09:37:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 46
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/b918a9d2c64bef3122de3e0b2536898e6a5290a7b7461994d5ff1ae698f6c8d8/wnhhh/iptv-list"
---

# iptv-list

Automatic aggregation of IPTV live streams: multi-upstream crawling → availability probing → frozen stream detection → unified playlist output.

## Release artifacts (automatically updated by the service each round)

| File | Description |
|---|---|
| `iptv.txt` | TVBox / MBox format: `频道名,url1#url2`; group headers use `分组名,#genre#` |
| `iptv.m3u` | Standard M3U, one `#EXTINF` entry per stream |
| `status.json` | Statistics for the current round: entries per upstream / alive count / elapsed time / group distribution |

The first line of `iptv.txt` is a `#更新时间 ... (北京时间)` comment showing the time of the most recent generation (clients skip lines starting with `#`).

## Source code

`aggregator/` is the aggregation service itself (Python 3.12 + requests, no web framework):

- `app.py` — crawling, probing, frozen stream detection, output, scheduled jobs, built-in HTTP server
- `sources.json` — upstream manifest
- `docker-compose.yml` — deployment parameters (all can be overridden with environment variables)
- `Dockerfile` / `requirements.txt`

Key features:
