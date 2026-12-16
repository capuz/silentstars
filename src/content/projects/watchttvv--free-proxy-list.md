---
repo: "watchttvv/free-proxy-list"
name: "free-proxy-list"
description: "free socks5 http https proxy-list 免费socks5代理 socks5爬虫代理 最新socks5"
originalDescription: "free socks5 http https proxy-list 免费socks5代理 socks5爬虫代理 最新socks5"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/watchttvv/free-proxy-list"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 168
forks: 59
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2025-09-19T21:31:55Z"
lastCommitAt: "2026-12-16T01:00:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 36
maintainers: ["watchttvv"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d4e58e58d3b834d525efc7c3d83d930631dfdf628d21907a7b1405b21fddca8/watchttvv/free-proxy-list"
---

# Proxy List

## Project Overview

I found an online proxy webpage that's quite interesting. Its proxies are updated fairly quickly, so I scraped it. The proxies are basically all usable, not the kind of list with 10,000 proxies where only a few work.

The site https://tomcat1235.nyc.mn/ is fairly comprehensive. If you're interested, go scrape it yourself.

## Features

- ⚡ Automatically fetches the latest proxy lists
- 🔄 Scheduled updates (runs once every hour)
- 📝 Standard output format: `protocol://ip:port [location]`
- 🌍 Includes geographic location information
- 📊 Supports multiple proxy protocols (HTTP, SOCKS5, etc.)

## Usage

### Manual Run

```bash
python generate_proxy_list.py
```

### Viewing Results

The proxy list is saved to the `proxy.txt` file, in the following format:

```
socks5://37.18.73.60:5566 [美国 加州 圣何塞]
http://123.143.162.221:6388 [韩国 首尔特别市]
socks5://35.183.59.99:5080 [加拿大 魁北克省 蒙特利尔]
```

## Automatic Updates

This project uses GitHub Actions for automated updates:

- 🕐 Runs automatically once every hour
- 📝 Automatically commits the updated proxy list
- 🔄 Keeps proxy information up to date

## Dependencies

- requests
- beautifulsoup4
