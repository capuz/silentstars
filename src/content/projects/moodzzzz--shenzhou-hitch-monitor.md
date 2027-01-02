---
repo: "Moodzzzz/shenzhou-hitch-monitor"
name: "shenzhou-hitch-monitor"
description: "Shenzhou Hitch Monitor: a monitoring tool for Shenzhou Car Rental's hitch (ride-along relocation) deals, including an API reverse-engineering report, lifecycle determination, email notifications, and a visual dashboard"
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
lastCommitAt: "2027-01-02T10:40:57Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 86
undervaluedScore: 58
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1fad05ecf8e909cd00ff24adaf1b150afbab3d7b49cb87febc33a5170a3b769/Moodzzzz/shenzhou-hitch-monitor"
---

# Shenzhou Car Prices · Hitch Monitor + Long-Term Rental Market

Monitors two types of cars in the Shenzhou Car Rental app:

1. **Hitch cars** (cross-city relocation special-price cars): a car must be driven from one city back to another, and you take it at a fixed price of 1 / 50 / 100 yuan, for a rental period of 1 to 13 days. These are mostly grabbed quickly, so a program needs to watch for them.
2. **Weekly / half-monthly / monthly rentals**: data is pulled for 7 / 15 / 30 days respectively. Daily averages from the list are only candidate references. Daily totals are verified separately against the price calendar, and no fees are fabricated before the order's payable fee breakdown is obtained.

What the program does: **periodically pulls the full list → compares lifecycle states (newly listed / locked / back in the order pool / expired and removed) → filters by conditions → sends email and other notifications**, and syncs the results to a searchable **visual dashboard**.
