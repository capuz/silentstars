---
repo: "Dynesshely/EverydayNews"
name: "EverydayNews"
description: "Archives Chinese internet hot searches (Baidu, Weibo, Bilibili) 3× daily since 2023 — a git-backed CSV dataset of 1100+ days, plus a Vue 3 app for browsing, full-text search and trend charts."
originalDescription: "Archives Chinese internet hot searches (Baidu, Weibo, Bilibili) 3× daily since 2023 — a git-backed CSV dataset of 1100+ days, plus a Vue 3 app for browsing, full-text search and trend charts."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Dynesshely/EverydayNews"
homepage: "https://dynesshely.github.io/EverydayNews/"
language: "HTML"
languages: ["HTML"]
languagePcts: [100]
topics: ["archive", "baidu", "bilibili", "crawler", "dataset", "github-pages", "hot-search", "news", "tailwindcss", "vite"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-10-16T06:20:48Z"
lastCommitAt: "2026-12-20T09:37:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 84
maintainers: ["Dynesshely", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c57b4d04aa9f65f8f1eecee8bdfb3fe9b9d9c92b900b64df6f340c91972c1e7c/Dynesshely/EverydayNews"
---

## Overview

**EverydayNews** is an automated archive project for Chinese internet hot-search rankings. It fetches the **Baidu Hot Search / Weibo Hot Search / Bilibili popular videos** rankings on a daily schedule and extends to the Zhihu hot list, Toutiao hot list, 36Kr hot list, and a batch of international rankings (Hacker News, Google Trends, Wikipedia, etc.). Each snapshot is saved as a CSV in a Git repository. A frontend build script then converts the data to JSON, and the results are served as an SPA for browsing, searching, and reviewing trends.

It addresses a simple problem: hot searches are **ephemeral**. Once a ranking refreshes, there is no complete record of what was trending that day, what rank it reached, or how hot it was. This project turns something that "changes every hour" into an archive that can be browsed day by day.
