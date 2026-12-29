---
repo: "yuxiaopeng/hacker-news-summarizer"
name: "hacker-news-summarizer"
description: "Uses the Google Gemini API to summarize Hacker News Top 100 articles and translate them into Chinese, updated automatically every day."
originalDescription: "使用Google Gemini API，对hacker news Top100文章总结摘要并翻译成体中文，每日自动更新。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yuxiaopeng/hacker-news-summarizer"
homepage: "https://yuxiaopeng.com/hacker-news-summarizer/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai", "gemini", "hacker-news", "hackernews", "summarizer"]
stars: 33
forks: 7
openIssues: 3
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-03-19T11:57:32Z"
lastCommitAt: "2026-12-29T22:53:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 50
maintainers: ["yuxiaopeng"]
openGraphImageUrl: "https://opengraph.githubassets.com/88734c6f8723025345b817da7e28086d324827ce45dae2d7cb687f824b38cf21/yuxiaopeng/hacker-news-summarizer"
---

# Hacker News 每日摘要

This is the daily summary of the Top 10. For more, click [Top 100](https://github.com/yuxiaopeng/hacker-news-summarizer/blob/HEAD/output/hacker_news_summary_2026-12-29.md).

*Last automatic update: 2026-12-29 22:53:42*
## 1. A 26-year-old glibc bug enables passwordless root privilege escalation

**Original title**: A 26-year-old glibc bug that gives you root without a password

**Original link**: [https://wakefield.co/research/glibc-local-privilege-escalation](https://wakefield.co/research/glibc-local-privilege-escalation)

Security researchers found a glibc bug that has existed for 26 years. Attackers can use environment variables to control the character set and language output of programs, triggering a format string vulnerability. This enables passwordless root local privilege escalation on mainstream Linux distributions, including Debian, Ubuntu, RHEL, Fedora, Amazon Linux, and Arch. The glibc team has released security patches together with major distributions. The fix filters the OUTPUT_CHARSET variable when setuid programs start and ignores this variable in secure mode.

---
