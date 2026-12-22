---
repo: "sentdm-examples/missed-call-text-back"
name: "missed-call-text-back"
description: "Missed-call text-back workflow combining Sent Voice webhooks and Messaging API (TypeScript)"
readmeQualityOk: true
url: "https://github.com/sentdm-examples/missed-call-text-back"
homepage: "https://docs.sent.dm"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["missed-call", "nextjs", "postgres", "render", "sent", "sent-dm", "sms-api", "sqlite", "text-back", "typescript"]
stars: 6
forks: 4
openIssues: 1
closedIssues: 5
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-11-30T18:32:03Z"
lastCommitAt: "2026-12-22T08:54:02Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 60
maintainers: ["parv15", "DYYKARE", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f446982672e1929b32d1e8db651d7c480a135047a2c5d890cab7e479179f6bf0/sentdm-examples/missed-call-text-back"
---

# Missed call text-back

This repository is a missed call text-back service for a small business. When a customer calls a Sent number and nobody picks up, the app texts the caller within seconds, says that the business will answer, and puts the caller's reply on a page where the front desk can handle it. Sent takes the call, rings the business phone and reports what happened. The app decides what the caller hears and whether to send a text, and it enforces every texting rule in code.

It runs in two ways that share the same code. Always on, on Render or in Docker, one process does the background work. Serverless, on Vercel, each background task is handed to `waitUntil` and Vercel Cron runs the periodic checks. See [Choose where to run it](#choose-where-to-run-it).

**Key Sent integration files**
