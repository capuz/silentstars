---
repo: "rdtscx/tariff"
name: "tariff"
description: "Carrier Tariff Monitoring · Data Display Site (China Mobile / China Unicom / China Telecom / China Broadcasting Network)"
originalDescription: "运营商资费监控 · 数据展示站（移动/联通/电信/广电）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/rdtscx/tariff"
homepage: "https://rdtscx.github.io/tariff/"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [47, 43]
stars: 21
forks: 18
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-21T04:07:28Z"
lastCommitAt: "2026-12-29T17:07:32Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 90
undervaluedScore: 52
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a1f5231e434f4f49276bc8573ce6a371a85214049b1bca66a491ad0a8b48ce6/rdtscx/tariff"
---

# Carrier Tariff Monitoring · Data Display Site

This repository is a **self-contained** carrier tariff monitoring project. It regularly fetches public tariff data from the official websites of four carriers: China Mobile, China Unicom, China Telecom, and China Broadcasting Network. It automatically builds a static display site and can optionally push changes to DingTalk, Feishu, WeCom, or email.

Crawling, building, and pushing are all handled by this repository's GitHub Actions (free and unlimited for public repositories). **The repository contains no code secrets.** All credentials are supplied through environment variables and Secrets.

> **Scheduling note**: The main site's `mobile-build.yml` schedules all four sites together (one round every 2 hours). At the start of each round, the `subsites` job in the same workflow also dispatches Unicom, Telecom, and Broadcasting Network, so all three refresh at the same frequency as Mobile. `mobile-heartbeat.yml`, `ops-heartbeat.yml`, and `build-watchdog.yml` act as fallbacks based on data staleness, working around missed GitHub schedule triggers and multi-hour delays.
