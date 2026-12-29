---
repo: "watchttvv/free-proxy-list"
name: "free-proxy-list"
description: "free socks5 http https proxy-list, free SOCKS5 proxy, SOCKS5 scraping proxy, latest SOCKS5"
originalDescription: "free socks5 http https proxy-list 免费socks5代理 socks5爬虫代理 最新socks5"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/watchttvv/free-proxy-list"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 170
forks: 59
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2025-09-19T21:31:55Z"
lastCommitAt: "2026-12-29T12:00:07Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 36
maintainers: ["watchttvv"]
openGraphImageUrl: "https://opengraph.githubassets.com/202c1101b399e005fba4578ffbbdf987a7455d1116bbe4ac0c1f307cc79afe72/watchttvv/free-proxy-list"
---

# Proxy List

## Project Introduction

I found an online proxy website that's quite handy. Its proxies are updated fairly often, so I scraped it. Nearly all of the proxies work. It isn't the kind of list with 10,000 proxies where only a handful are usable.

The website https://tomcat1235.nyc.mn/ has a fairly comprehensive collection. If you're interested, go scrape it yourself.

## Features

- ⚡ Automatically fetches the latest proxy list
- 🔄 Scheduled updates (runs once every hour)
- 📝 Standard format output: `protocol://ip:port [location]`
- 🌍 Includes geographic location information
- 📊 Supports multiple proxy protocols (HTTP, SOCKS5, etc.)

## Usage

### Manual Run

```bash
python generate_proxy_list.py
```

### Viewing Results

The proxy list is saved in the `proxy.txt` file, in the following format:

```
socks5://37.18.73.60:5566 [United States California San Jose]
http://123.143.162.221:6388 [South Korea Seoul Special City]
socks5://35.183.59.99:5080 [Canada Quebec Montreal]
```

## Automatic Updates

This project uses GitHub Actions for automated updates:
