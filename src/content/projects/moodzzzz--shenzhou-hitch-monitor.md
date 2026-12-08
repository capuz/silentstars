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
stars: 7
forks: 5
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-20T13:23:19Z"
lastCommitAt: "2026-12-08T13:41:24Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 86
undervaluedScore: 55
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5aefd6b7053e34e9a31d8eeac2c562d1a941c17c9f7713854e01fdd5aa6933c9/Moodzzzz/shenzhou-hitch-monitor"
---

# Shenzhou Car Prices · Hitch Monitor + Long-Term Rental Market

Watches two types of cars in the Shenzhou Car Rental app:

1. **Hitch cars** (cross-city relocation special-price cars): cars that need to be driven back from one city to another. You drive the car over at a fixed price of 1 / 50 / 100 yuan, with a rental period of 1–13 days. They are usually grabbed quickly once released, so the program needs to watch for them.
2. **Weekly / half-monthly / monthly rentals**: data is fetched for 7 / 15 / 30 days respectively. The list's daily average is only a candidate reference; the price calendar is checked separately with per-day totals, and nothing is fabricated before the order's payable fee breakdown is obtained.

What the program does: **periodically pulls the full dataset → compares lifecycle states (newly listed / locked / back in the order pool / expired and removed) → filters by criteria → sends email and other notifications**, and syncs results to a searchable **visual dashboard**.
