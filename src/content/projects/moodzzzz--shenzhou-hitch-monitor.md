---
repo: "Moodzzzz/shenzhou-hitch-monitor"
name: "shenzhou-hitch-monitor"
description: "Shenzhou car-rental ride-hitch monitor: a watch tool for Shenzhou Car Rental's ride-hitch (顺风车) listings, including an API reverse-engineering report, lifecycle determination, email notifications, and a visual dashboard."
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
lastCommitAt: "2026-12-14T09:40:58Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 86
undervaluedScore: 55
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5aefd6b7053e34e9a31d8eeac2c562d1a941c17c9f7713854e01fdd5aa6933c9/Moodzzzz/shenzhou-hitch-monitor"
---

# Shenzhou Car Price · Ride-Hitch Monitor + Long-Term Rental Market

Watches two kinds of cars in the Shenzhou Car Rental app:

1. **Ride-hitch cars** (special-price cars relocated between cities): a car has to be moved from one city back to another. You drive it there at a fixed price of 1 / 50 / 100 yuan, for a rental period of 1–13 days. These are basically snapped up on release, so a program is needed to watch for them.
2. **Weekly / half-month / monthly rentals**: figures are pulled separately for 7 / 15 / 30 days. The list's daily average is only a candidate reference; the price calendar is checked separately with per-day totals. No figures are fabricated until the payable fee breakdown is obtained from the order.

What the program does: **scheduled full pull → compare lifecycle (newly listed / locked / returned to order pool / expired and removed) → filter by conditions → send email and other notifications**, and sync the results to a searchable **visual dashboard**.
