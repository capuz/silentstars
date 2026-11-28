---
repo: "ugomeda/epaper-dashboard"
name: "epaper-dashboard"
description: "An e-paper dashboard for Spectra6 and Inkplate10 that displays news from RSS feeds and weather forecasts from the MET Norway Weather API"
readmeQualityOk: true
url: "https://github.com/ugomeda/epaper-dashboard"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [37, 34]
topics: ["e-ink", "inkplate", "inkplate-10", "epaper", "epaper-displays", "epaper-screen", "spectra6"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-10-22T20:51:14Z"
lastCommitAt: "2026-11-28T12:05:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 65
maintainers: ["ugomeda"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9e7ed535b21a6ba4a6b9d1aae4250fabd55ca5ccbc82efd8604cfeeed1f0061/ugomeda/epaper-dashboard"
---

# epaper-dashboard

An e-paper dashboard that displays news from RSS feeds and weather forecasts from the [MET Norway Weather API](https://api.met.no/)

## Supported hardware

- [Inkplate 10 V2](https://soldered.com/collections/fast-refresh-e-paper-modules/products/inkplate-10)
- Spectra 6 ([Seeed Studio EE02](https://www.seeedstudio.com/XIAO-ePaper-Display-Board-ESP32-S3-EE02-p-6639.html))

## Server

The server generates the dashboard as an HTML page, uses Firefox to take a screenshot, and converts it into a PNG image that can be sent to the display.

### Docker quickstart

A prebuilt image is available on [Docker Hub](https://hub.docker.com/r/ugomeda/epaper-dashboard).

Create a configuration file from the example, then run the container:

```bash
cp config.example.toml config.toml

docker run --rm \
    --pull always \
    -v "$(pwd)/config.toml:/app/config.toml:ro" \
    -p 8000:8000 \
    ugomeda/epaper-dashboard:latest
```

### Run locally

Install and run the server using [uv](https://docs.astral.sh/uv/):

```bash
cp config.example.toml config.toml
uv sync
uv run playwright install firefox --with-deps
uv run uvicorn epaper_dashboard.app:app
```
