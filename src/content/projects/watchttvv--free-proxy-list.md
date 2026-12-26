---
repo: "watchttvv/free-proxy-list"
name: "free-proxy-list"
description: "free socks5 http https proxy-list, free socks5 proxies, socks5 crawler proxies, latest socks5"
originalDescription: "free socks5 http https proxy-list 免费socks5代理 socks5爬虫代理 最新socks5"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/watchttvv/free-proxy-list"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 169
forks: 59
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2025-09-19T21:31:55Z"
lastCommitAt: "2026-12-26T12:00:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 36
maintainers: ["watchttvv"]
openGraphImageUrl: "https://opengraph.githubassets.com/76697859adcb71f6e23efc5f68fbca881eb24c20ee8bb13049676de33239bc70/watchttvv/free-proxy-list"
---

# Proxy List

## Project Introduction

I came across an online proxy webpage that's quite interesting. Its proxies update fairly quickly, so I scraped it. Nearly all of them are usable. It's not the kind of list with 10,000 proxies where only a handful actually work.

The site https://tomcat1235.nyc.mn/ has a fairly comprehensive collection. If you're interested, go scrape it yourself.

## Features

- ⚡ Automatically scrapes the latest proxy list
- 🔄 Scheduled updates (runs once every hour)
- 📝 Standard output format: `协议://ip:port [地址位置]`
- 🌍 Includes geolocation information
- 📊 Supports multiple proxy protocols (HTTP, SOCKS5, etc.)

## Usage

### Manual Run

```bash
python generate_proxy_list.py
```

### Viewing Results

The proxy list is saved to `proxy.txt` in the following format:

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
