---
repo: "Moodzzzz/shenzhou-hitch-monitor"
name: "shenzhou-hitch-monitor"
description: "Shenzhou car rental hitch monitor: a tool for watching Shenzhou Car Rental's hitch (cross-city relocation) vehicles, with an API reverse-engineering report, lifecycle determination, email notifications, and a visual dashboard"
originalDescription: "神州顺风车监控：神州租车顺风车盯盘工具，含接口逆向报告、生命周期判定、邮件通知与可视看板"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Moodzzzz/shenzhou-hitch-monitor"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [62, 22]
stars: 6
forks: 4
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-20T13:23:19Z"
lastCommitAt: "2026-12-04T04:41:15Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 55
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f8f706fa9c908bc31a584736f77ae55a144d4bb827344b2668d95e28658f4809/Moodzzzz/shenzhou-hitch-monitor"
---

# Shenzhou Car Prices · Hitch Monitor + Long-Term Rental Market

Monitors two types of vehicles in the Shenzhou Car Rental app:

1. **Hitch vehicles** (cross-city relocation special-price cars): a car needs to be driven from one city back to another. You drive it there for a fixed price of 1, 50, or 100 yuan, with a rental period of 1 to 13 days. These are released almost on a first-come, first-served basis, so a program is needed to watch for them.
2. **Weekly / half-monthly / monthly rentals**: data is fetched separately for 7, 15, and 30 days. The list's daily average is only a candidate reference. The price calendar is checked separately to total the daily amounts, and nothing is fabricated before the order's payable fee breakdown has been obtained.

What the program does: **periodically fetches the full list → compares lifecycle states (newly listed / locked / back in the order pool / expired and removed) → filters by criteria → sends email and other notifications**, and syncs the results to a searchable **visual dashboard**.
