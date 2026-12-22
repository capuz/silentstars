---
repo: "rdtscx/tariff"
name: "tariff"
description: "Carrier Tariff Monitoring · Data Display Site (China Mobile/China Unicom/China Telecom/China Broadcasting Network)"
originalDescription: "运营商资费监控 · 数据展示站（移动/联通/电信/广电）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/rdtscx/tariff"
homepage: "https://rdtscx.github.io/tariff/"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [49, 43]
stars: 20
forks: 17
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-21T04:07:28Z"
lastCommitAt: "2026-12-22T08:58:22Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 90
undervaluedScore: 52
maintainers: ["github-actions[bot]", "rdtscx"]
openGraphImageUrl: "https://opengraph.githubassets.com/27d48082ff25b0ce77c400a3f0347c82844f0184548e1ceb740a96fdb026ce85/rdtscx/tariff"
---

# Carrier Tariff Monitoring · Data Display Site

This repository is a **self-contained** carrier tariff monitoring project. It periodically scrapes public tariff data from the official websites of four carriers (China Mobile, China Unicom, China Telecom, and China Broadcasting Network), automatically builds a static display site, and optionally pushes changes to DingTalk / Feishu / WeCom / email.

Scraping, building, and pushing are all done by this repository's GitHub Actions (free and unlimited for public repositories). **It contains no code secrets.** All credentials go through environment variables and Secrets.

> **Scheduling note**: The four sites are scheduled together by the main site's `mobile-build.yml` (one round every 2 hours). At the start of each round, the `subsites` job of the same workflow also dispatches China Unicom, China Telecom, and China Broadcasting Network, so all three share the same refresh frequency as China Mobile. `mobile-heartbeat.yml` / `ops-heartbeat.yml` / `build-watchdog.yml` act as a fallback based on data staleness, working around GitHub schedule missed triggers and delays of several hours.
