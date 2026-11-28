---
repo: "Moodzzzz/shenzhou-hitch-monitor"
name: "shenzhou-hitch-monitor"
description: "Shenzhou car hitch monitor: a watch tool for Shenzhou Rental hitch cars, including an API reverse-engineering report, lifecycle determination, email notifications, and a visual dashboard"
originalDescription: "神州顺风车监控：神州租车顺风车盯盘工具，含接口逆向报告、生命周期判定、邮件通知与可视看板"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Moodzzzz/shenzhou-hitch-monitor"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [62, 22]
stars: 6
forks: 3
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-20T13:23:19Z"
lastCommitAt: "2026-11-28T12:11:01Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 52
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f8f706fa9c908bc31a584736f77ae55a144d4bb827344b2668d95e28658f4809/Moodzzzz/shenzhou-hitch-monitor"
---

# Shenzhou Car Price · Hitch Monitor + Long-Term Rental Market

Monitors two types of cars in the Shenzhou Rental app:

1. **Hitch cars** (cross-city relocation special-price cars): a car must be driven from one city back to another. You drive it there at a fixed price of 1 yuan / 50 yuan / 100 yuan, with a rental period of 1 to 13 days. These are mostly released on a first-come basis, so a program is needed to watch for them.
2. **Weekly / half-month / monthly rentals**: data is fetched for 7 / 15 / 30 days respectively. Daily averages from the list are only candidate references; the price calendar is checked separately with day-by-day totals. No fee details are fabricated before the order's payable breakdown is obtained.

What the program does: **periodically fetch the full list → compare lifecycle (newly listed / locked / returned to order pool / expired and removed) → filter by conditions → send email and other notifications**, and sync the results to a searchable **visual dashboard**.
