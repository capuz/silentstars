---
repo: "Moodzzzz/shenzhou-hitch-monitor"
name: "shenzhou-hitch-monitor"
description: "Shenzhou Hitch Monitor: a watch tool for Shenzhou Car Rental hitch cars, including an API reverse-engineering report, lifecycle determination, email notifications, and a visual dashboard"
originalDescription: "神州顺风车监控：神州租车顺风车盯盘工具，含接口逆向报告、生命周期判定、邮件通知与可视看板"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Moodzzzz/shenzhou-hitch-monitor"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [62, 22]
stars: 8
forks: 8
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-20T13:23:19Z"
lastCommitAt: "2026-12-29T13:51:47Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 86
undervaluedScore: 58
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1fad05ecf8e909cd00ff24adaf1b150afbab3d7b49cb87febc33a5170a3b769/Moodzzzz/shenzhou-hitch-monitor"
---

# Shenzhou Car Prices · Hitch Monitor + Long-Term Rental Tracker

Watches two types of cars in the "Shenzhou Car Rental" app:

1. **Hitch cars** (cross-city relocation special-price cars): the car must be driven from one city back to another. You drive it there at a fixed price of 1, 50, or 100 yuan, for a rental period of 1–13 days. They are released mostly on a first-come, first-served basis, so a program is needed to monitor them.
2. **Weekly / half-month / monthly rentals**: data is fetched separately for 7, 15, and 30 days. The list's daily average is only a candidate reference; the price calendar is checked separately by summing day by day. Fees are not fabricated before the order's payable fee breakdown is obtained.

What the program does: **periodically pulls the full list → compares lifecycle (newly listed / locked / back in order pool / expired and removed) → filters by conditions → sends email and other notifications**, and syncs results to a searchable **visual dashboard**.
