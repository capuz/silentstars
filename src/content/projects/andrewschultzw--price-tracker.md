---
repo: "andrewschultzw/price-tracker"
name: "price-tracker"
description: "Self-hosted price tracker for any retailer. Multi-seller support, Discord/ntfy/webhook notifications, SQLite-backed, runs in a single Node process."
readmeQualityOk: true
url: "https://github.com/andrewschultzw/price-tracker"
language: "TypeScript"
languages: ["TypeScript", "HTML"]
languagePcts: [55, 44]
topics: ["homelab", "nodejs", "notifications", "playwright", "price-tracker", "react", "self-hosted", "sqlite", "typescript", "web-scraping"]
stars: 5
forks: 4
openIssues: 9
closedIssues: 12
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-03-21T18:11:56Z"
lastCommitAt: "2026-12-21T19:08:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 71
maintainers: ["andrewschultzw"]
openGraphImageUrl: "https://opengraph.githubassets.com/490f964235f9678abe76b092a953e4664f5b2e2744378eb84afa81d5b46ae58a/andrewschultzw/price-tracker"
---

# Price Tracker

> A self-hosted price tracker for anything you can link to. Multi-seller support, multiple notification channels, and a dashboard that actually respects your attention.

## What it is

Paste a product URL, set a target price, and get notified when the price drops. Same idea as CamelCamelCamel or Keepa but for any retailer (not just Amazon), self-hosted on your own box, and without the "email us for pricing" upsell funnel.

Built as a homelab project, designed to be portable. Runs in a single Node process with a SQLite file for storage — no external database, no Redis, no Docker orchestration required. Comfortable on a 1 vCPU / 2 GB container.
