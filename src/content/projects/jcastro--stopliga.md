---
repo: "jcastro/stopliga"
name: "stopliga"
description: "Tebas... Te Bas?"
readmeQualityOk: true
url: "https://github.com/jcastro/stopliga"
homepage: "https://www.jonatancastro.com/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 36
forks: 6
openIssues: 0
closedIssues: 16
watchers: 1
contributors: 4
recentReleases: 9
createdAt: "2026-04-15T19:21:16Z"
lastCommitAt: "2026-12-30T11:06:14Z"
lastReleaseAt: "2026-12-30T11:08:15Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 96
undervaluedScore: 41
maintainers: ["jcastro", "gjulianm", "ajmasia"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0db24f2499b07ae03d264cf24854865e13bb191939624147fb07b027243c33c/jcastro/stopliga"
---

# StopLiga

StopLiga reads the public block status from [`hayahora.futbol`](https://hayahora.futbol/) and keeps one managed route or rule called `StopLiga` in sync.

It uses Hayahora's canonical JSON feed and derives destinations from the active entries in that structured payload.

Supported routers:

- `unifi`
- `omada`
- `opnsense`

## Quick Start

If you can run Docker, you can usually run StopLiga.

1. Copy `.env.example` to `.env`
2. In `.env`, choose your router and fill only that section
3. Prepare the persistent folders for the container user, then start it

```bash
cp .env.example .env
mkdir -p data config
sudo chown 10001:10001 data
docker compose pull
docker compose up -d
docker compose logs -f
```

Most users only need `.env`.

`config.toml` is optional and only useful if you want to keep non-secret settings out of `.env`.

## What StopLiga Does

### UniFi

- creates the managed policy route if it does not exist
- updates it when the IP list changes
- enables it when blocks are active
- disables it when blocks end

### Omada

- creates or updates managed IP groups
- creates or updates the managed policy route
- enables or disables it from the live status
