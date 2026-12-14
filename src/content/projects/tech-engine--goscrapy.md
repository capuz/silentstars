---
repo: "tech-engine/goscrapy"
name: "goscrapy"
description: "GoScrapy: High perfomance webscraping framework in Go, inspired by Python's Scrapy. Supports JS rendering."
readmeQualityOk: true
url: "https://github.com/tech-engine/goscrapy"
homepage: "https://goscrapy.com"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["golang", "goscraper", "scrapy", "webscraper", "spider", "data-extraction", "web-crawler", "webscrapping", "go-scrapy", "browser-automation"]
stars: 384
forks: 44
openIssues: 0
closedIssues: 0
watchers: 9
contributors: 2
recentReleases: 1
createdAt: "2023-07-27T06:47:50Z"
lastCommitAt: "2026-12-14T10:00:52Z"
lastReleaseAt: "2026-12-06T16:25:04Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 90
undervaluedScore: 37
maintainers: ["tech-engine"]
openGraphImageUrl: "https://opengraph.githubassets.com/070eff01593ea70e1b921e0097745a6c38827a00fdccde1c3839da8fa1042a15/tech-engine/goscrapy"
fundingLinks: ["GITHUB:https://github.com/tech-engine"]
discussionCount: 0
---

# GoScrapy: Web Scraping Framework in Go




**GoScrapy** is a web scraping framework for Go, designed with the familiar architecture of Python's Scrapy. You write spiders that parse pages and yield items, GoScrapy schedules the requests, runs them concurrently, retries the ones that fail, drops duplicates and exports your items to CSV, JSON, MongoDB, Google Sheets or Firebase. Pages that build their content with JavaScript are rendered in Chrome, and a crawl can be shared across processes.

GoScrapy v1 is stable, everything exported stays backward compatible until v2.

## Why GoScrapy?

While low-level scraping libraries are powerful, many teams require the high-level architectural framework established by Scrapy. **GoScrapy** brings this architectural discipline natively to Go, organizing your request callbacks, middlewares, and pipelines into a structured, manageable workflow.

Instead of manually orchestrating retries, cookie isolation, or database handoffs, GoScrapy provides the engine that powers your spiders. You focus purely on the extraction logic; the framework manages the high-throughput lifecycle and concurrency in the background.
