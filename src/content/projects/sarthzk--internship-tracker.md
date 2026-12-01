---
repo: "Sarthzk/internship-tracker"
name: "internship-tracker"
description: "Auto-updated tech internships in India from 160+ company career pages, with Telegram alerts. Serverless on GitHub Actions."
readmeQualityOk: true
url: "https://github.com/Sarthzk/internship-tracker"
homepage: "https://t.me/tech_internships"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["github-actions", "india", "internships", "job-board", "llm", "python", "telegram-bot"]
stars: 180
forks: 10
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-10-22T11:15:08Z"
lastCommitAt: "2026-12-01T09:04:10Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 27
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee7583889b5369f823fc9444f2702215ab5072198970afbfa796407c41d7cd9a/Sarthzk/internship-tracker"
---

# India Tech Internships Tracker

An automatically updated list of **tech internships in India** (and remote-India) from the career
pages of 160+ companies that Indian students want to intern at, from big tech and banks to
startups: Google, Microsoft, Apple, Amazon, Nvidia, Goldman Sachs, Citi, Bosch, Quadeye, Juspay and
more. A small label under each company name shows what kind of company it is.

## How it works

A GitHub Actions job checks each company's official career page on a schedule, keeps only
internships located in India for tech roles, and compares them with what it saw last time.
New postings are saved to [`data/listings.json`](https://github.com/Sarthzk/internship-tracker/blob/HEAD/data/listings.json) and this page is regenerated.
There is no server and no database: this repository is the database.

**Get alerts on Telegram:** the only official channel is [t.me/tech_internships](https://t.me/tech_internships).
Any other channel using this name is not ours.

Links always go to the company's official career page. We never ask for money, personal
details or messages on WhatsApp/Telegram. Always apply on the company's site.
