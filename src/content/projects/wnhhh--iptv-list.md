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
stars: 13
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-02T01:45:36Z"
lastCommitAt: "2026-12-29T17:36:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 44
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/25f823c59fb036cb540be8e53fa4904dbf07da25d9379efa09d9685c2232da6c/wnhhh/iptv-list"
---

# iptv-list

Automatic aggregation of IPTV live stream sources: multi-upstream fetching → availability probing → frozen stream detection → output as a unified playlist.

## Published artifacts (automatically updated by the service each round)

| File | Description |
|---|---|
| `iptv.txt` | TVBox / MBox format: `channel name,url1#url2`; groups are marked with `group name,#genre#` |
| `iptv.m3u` | Standard M3U, one `#EXTINF` entry per stream |
| `status.json` | Statistics for this round: entries per upstream / alive count / duration / group distribution |

The first line of `iptv.txt` is a `#更新时间 ... (北京时间)` comment showing when it was last generated (Beijing time). Clients skip lines starting with `#`.

## Source code

`aggregator/` is the aggregation service itself (Python 3.12 + requests, no web framework):

- `app.py` — fetching, probing, frozen stream detection, output, scheduled runs, built-in HTTP service
- `sources.json` — upstream manifest
- `docker-compose.yml` — deployment parameters (all can be overridden with environment variables)
- `Dockerfile` / `requirements.txt`

Key features:
