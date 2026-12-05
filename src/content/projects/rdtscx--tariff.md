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
languagePcts: [67, 31]
stars: 13
forks: 12
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-21T04:07:28Z"
lastCommitAt: "2026-12-05T19:35:27Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 90
undervaluedScore: 58
maintainers: ["github-actions[bot]", "rdtscx"]
openGraphImageUrl: "https://opengraph.githubassets.com/115c9767c40618976f3b233b0c591c13b3b50a2b41602136907bd75e91363ed8/rdtscx/tariff"
---

# Carrier Tariff Monitoring · Data Display Site

This repository is a **self-contained** carrier tariff monitoring project: it periodically scrapes public tariff data from the official websites of four carriers (China Mobile, China Unicom, China Telecom, and China Broadcasting Network), automatically builds a static display site, and optionally pushes changes to DingTalk / Feishu / WeCom / email.

Scraping, building, and pushing are all handled by this repository's GitHub Actions (free and unlimited for public repositories), **and contain no code secrets**. All credentials go through environment variables and Secrets.

> **Scheduling note**: The four sites are scheduled together by the main site's `mobile-build.yml` (one round every 2 hours). At the start of each round, the `subsites` job of the same workflow also dispatches China Unicom / China Telecom / China Broadcasting Network, keeping these three on the same refresh frequency as China Mobile. `mobile-heartbeat.yml` / `ops-heartbeat.yml` / `build-watchdog.yml` act as a fallback based on data staleness, working around dropped GitHub schedule triggers and delays of several hours.
