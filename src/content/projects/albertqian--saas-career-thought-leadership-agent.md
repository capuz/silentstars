---
repo: "albertqian/saas-career-thought-leadership-agent"
name: "saas-career-thought-leadership-agent"
description: "Insight generator based on articles and LinkedIn"
readmeQualityOk: true
url: "https://github.com/albertqian/saas-career-thought-leadership-agent"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 14
forks: 32
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-18T04:19:18Z"
lastCommitAt: "2026-12-15T23:36:32Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 79
undervaluedScore: 61
maintainers: ["albertqian"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d01c12e5fc656685cbf05e9bc22f4d5f46ab660188beb2f5beb8d10a707eefc/albertqian/saas-career-thought-leadership-agent"
---

# Post Agent — Setup Guide

A personal daily agent that surfaces relevant B2B SaaS/AI articles, captures your opinion, generates LinkedIn and Facebook posts in your voice, and publishes them on approval.

---

## How It Works

1. **GitHub Actions** runs at 8am weekdays, fetches the best article from your RSS feeds, commits it to `state.json`, and emails you a link
2. **You click the link** → Streamlit app opens with the article
3. **You type your raw opinion** → agent generates LinkedIn + Facebook posts in your voice
4. **You edit if needed** → click Approve & Post → live

---

## One-Time Setup

### 1. Fork / Clone This Repo

Push to your own GitHub account. Keep it private.

### 2. Create a Streamlit Account

Go to [share.streamlit.io](https://share.streamlit.io) → Connect GitHub → Deploy `app.py` from your repo.
