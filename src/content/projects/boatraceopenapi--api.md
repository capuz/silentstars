---
repo: "boatraceopenapi/api"
name: "api"
description: "A project for publishing a boatrace (motorboat racing) API using GitHub Actions and GitHub Pages."
originalDescription: "A project for publishing a boatrace API with GitHub Actions and GitHub Pages. / GitHub Actions と GitHub Pages を利用してボートレース（競艇）の API を公開するプロジェクト"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/boatraceopenapi/api"
homepage: "https://boatraceopenapi.github.io/api/"
language: "PHP"
languages: ["PHP", "Shell"]
languagePcts: [69, 20]
topics: ["boatrace", "php", "api"]
stars: 11
forks: 0
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-31T07:36:11Z"
lastCommitAt: "2026-12-21T11:01:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 50
maintainers: ["boatraceopenapi[bot]", "dependabot[bot]", "shimomo"]
openGraphImageUrl: "https://opengraph.githubassets.com/4837b4b7f2010f568f9036391e4b5ee555d8a40880f54bbc847095fd1cc1c347/boatraceopenapi/api"
---

---

## ⚠️ Notes

**Please check the following before using this API.**

- **This is unofficial.** It has no affiliation with the BOAT RACE official website or related organizations.
- **It is not real-time.** Data is updated periodically about every 10 minutes via GitHub Actions, so the latest information may be delayed by about 10–20 minutes.
- **Accuracy and completeness are not guaranteed.** Missing or incorrect data may be included due to collection and conversion processes.
- **If you need official information, always check the BOAT RACE official website.**
- **Use at your own risk.**

---

## 📝 Overview

This API provides boatrace (motorboat racing) data. The data is published on GitHub Pages and provided in JSON format.

| Item | Details |
|---|---|
| Supported venues | All 24 venues nationwide (one day's data includes information for all venues) |
| Available data | Race cards, pre-race information, results |
| Updates | Current day's data is updated about every 10 minutes |

---

## 🌐 Endpoints

Supported period: **From January 1 of the previous year onward**

```bash
https://boatraceopenapi.github.io/api/v1/YYYY/YYYYMMDD.json
```
