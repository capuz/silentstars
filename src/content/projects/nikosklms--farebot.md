---
repo: "nikosklms/FareBot"
name: "FareBot"
description: "A self-hosted Telegram bot that finds the cheapest flights, tracks fares, and alerts you when prices drop—so you can spend less time searching and more time planning your next trip."
readmeQualityOk: true
url: "https://github.com/nikosklms/FareBot"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["docker", "flight-tracker", "google-flights", "python", "self-hosted", "telegram-bot"]
stars: 52
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-07-23T21:44:01Z"
lastCommitAt: "2026-11-28T12:12:23Z"
lastReleaseAt: "2026-11-28T12:14:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 33
maintainers: ["nikosklms"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1310391400/569d5643-ff13-404e-b427-adfd29f22b9f"
---

---

A Telegram bot that watches Google Flights for you. Search a route, track it until it drops under your budget, or scan a whole region for the best deals from your airport.

## What it does

- **`/search`** finds the cheapest flights for a date or a date range and flags fares well below their usual price.
- **`/track`** checks a route every 6, 12 or 24 hours and messages you when it drops under your budget.
- **`/explore`** searches every destination in a region (Europe, Asia, the Greek islands and more) and ranks them by price or by discount.
- **`/digest`** runs an explore search every week and sends you the results at a time you pick.
- **`/mytracks`** lists your trackers and digests. You can edit, pause, share or delete them.
