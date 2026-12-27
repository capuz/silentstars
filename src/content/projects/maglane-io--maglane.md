---
repo: "maglane-io/maglane"
name: "maglane"
description: "Self-hosted proxy scraper, checker and rotator. Collects public proxies on a schedule, keeps checking them, and serves the working ones through rotating endpoints."
readmeQualityOk: true
url: "https://github.com/maglane-io/maglane"
homepage: "https://maglane.io/"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [48, 25]
topics: ["rotating-proxy", "scraping", "proxy", "proxy-checker", "proxy-list", "proxy-scraper", "proxy-server", "angular", "docker", "golang"]
stars: 33
forks: 6
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-11-17T14:35:51Z"
lastCommitAt: "2026-12-27T15:39:20Z"
lastReleaseAt: "2026-02-05T13:02:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 57
maintainers: ["Kuucheen"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/889902532/b4f67158-0b50-4fce-a3d5-b01019101ad2"
discussionCount: 0
---

## Overview

Maglane scrapes public proxy lists on a schedule, imports your own proxies, keeps
checking which ones work, and serves them through stable rotating endpoints. You
get a usable proxy pool without running a separate proxy scraper and proxy
checker, sorting through stale lists, or replacing dead proxies by hand.

Run it on your own infrastructure with Docker Compose, manage it in the web
dashboard, and connect your applications through the API or a rotating proxy.

## What it does

**Collection and import**

- Scrapes public proxy lists on a schedule over HTTP, or with Chromium for JavaScript pages
- Imports proxy lists and provider endpoints for IPv4, IPv6, and hostnames with credentials
- Optional bundled SearXNG integration discovers new scrape sources and prunes dead ones
- Automatic per-source tagging, `robots.txt` checks, and website or IP blacklists

**Checking and reputation**
