---
repo: "jeanzxiang-xjz/my-cfo-agent"
name: "my-cfo-agent"
description: "A private consumer agent that supports local or cloud deployment. After you pay, one tap turns your bills into a personal cash flow system that can analyze them and answer follow-up questions."
originalDescription: "一个支持本地/云端部署的私人消费Agent，支付后点一下，账单自动变成能分析、能追问的个人现金流系统。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/jeanzxiang-xjz/my-cfo-agent"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [48, 33]
topics: ["ai-agent", "deepseek", "personal-finance", "python", "react", "self-hosted"]
stars: 119
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-13T09:51:55Z"
lastCommitAt: "2026-11-30T15:17:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 26
maintainers: ["jeanzxiang-xjz"]
openGraphImageUrl: "https://opengraph.githubassets.com/50446ae667abfbeb40912a19e3ffcaa4e0a59486c0b8f095cd4ed2474abb1469/jeanzxiang-xjz/my-cfo-agent"
---

**Chinese** · [English](https://github.com/jeanzxiang-xjz/my-cfo-agent/blob/HEAD/README.en.md)

# My CFO Brain

**After you pay, one tap turns your bills into a personal cash flow system that can analyze them and answer follow-up questions.**

A self-hosted, multi-user private finance CFO Agent:<br>
iPhone Shortcuts upload bill screenshots directly to the server → OCR and rule-based parsing → one SQLite ledger per user → Web finance brain + LLM chat.<br>
One application, one domain, ready to use once you sign up. Run it on your own Mac, or deploy it to a server that runs 24/7. OCR runs fully offline on the local machine.

[Why this project](#-为什么做它) · [How it works](#-一笔钱的旅程) · [Quick start](#-快速上手) · [Architecture](#-系统架构) · [Design highlights](#-设计亮点) · [Roadmap](#%EF%B8%8F-roadmap)

---

## 💡 Why this project

The fundamental problem with traditional bookkeeping tools is that **you have to record everything manually**. You open the app, pick a category, enter the amount, add notes... The maintenance cost is too high, and most people can't keep it up for three months. Once the data stops, analysis is impossible.
