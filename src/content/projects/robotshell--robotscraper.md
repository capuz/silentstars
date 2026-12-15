---
repo: "robotshell/robotScraper"
name: "robotScraper"
description: "RobotScraper is a simple tool written in Python to check each of the paths found in the robots.txt file and what HTTP response code they return."
readmeQualityOk: true
url: "https://github.com/robotshell/robotScraper"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["infosec", "bugbounty", "hacking", "tool", "python", "robots", "scraper", "bounty-hunting-tools"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2021-06-16T13:30:48Z"
lastCommitAt: "2026-12-15T17:03:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 35
maintainers: ["robotshell"]
openGraphImageUrl: "https://opengraph.githubassets.com/569bf55019c792a96e97c30fa429fe87b5b15305b7c84982193620880504e8a4/robotshell/robotScraper"
---

# robotScraper

**robotScraper** is a robots.txt and sitemap recon tool built for Bug Bounty hunters and penetration testers.

It pulls the robots.txt and every sitemap of one or many targets, extracts all the paths and URLs they expose, probes each one and tells you which are actually alive, redirecting or forbidden.

robotScraper focuses on **paths that respond**, not on dumping files you could read in the browser

---

## 🚀 Features

- Single target, multiple targets from file or stdin
- Allow and Disallow extraction with comment handling
- Sitemap discovery from robots.txt and common locations (sitemap.xml, sitemap_index.xml, sitemap.txt...)
- Recursive sitemap index parsing, gzip sitemaps and plain text sitemaps
- Every sitemap entry probed, scoped to the target and its subdomains
- Concurrent probing of every path (--threads)
- Status code, response size, redirect location and source (robots or sitemap) for each url
- Historical robots.txt versions from the Wayback Machine (--wayback)
- Wildcard rules (*, $) reported separately instead of probed blindly
- Status code matching and filtering (-mc, -fc)
- Automatic HTTPS to HTTP fallback
- Custom headers, user agent and proxy…
