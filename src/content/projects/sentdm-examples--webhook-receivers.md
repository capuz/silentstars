---
repo: "sentdm-examples/webhook-receivers"
name: "webhook-receivers"
description: "Webhook receiver starters for the Sent API in Express, FastAPI, and Gin"
readmeQualityOk: true
url: "https://github.com/sentdm-examples/webhook-receivers"
homepage: "https://docs.sent.dm"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [55, 31]
topics: ["express", "fastapi", "gin", "go", "hmac", "nextjs", "python", "sent", "sent-dm", "signature-verification"]
stars: 7
forks: 3
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-11-30T18:31:35Z"
lastCommitAt: "2026-12-29T11:26:11Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 80
undervaluedScore: 40
maintainers: ["dependabot[bot]", "parv15", "arbianst"]
openGraphImageUrl: "https://opengraph.githubassets.com/23ee1035118063d7a568a42ab7753c7ec30a65d2d5900f53e55f43c3ce6ebd36/sentdm-examples/webhook-receivers"
---

# Webhook Receivers for the Sent API

This repository holds three small webhook receivers for the [Sent](https://sent.dm) messaging API, one each in Express, FastAPI and Gin, plus a Next.js dashboard that shows what any of them has stored. Every receiver verifies the signature over the raw body, stores each event once, keeps the latest status of every message, tells you when a person has to step in and answers in the way that lets Sent retry safely. Copy the one that matches your stack, or run all three and compare them.

**Key Sent integration files**
