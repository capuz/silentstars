---
repo: "williamxhero/QuoteMux"
name: "QuoteMux"
description: "A unified stock data integration API for China's A-share market. It aggregates data sources such as OpenTDX, efinance, mootdx, AkShare, Tushare, and more, and provides more reliable market data through a single interface. It includes a fallback mechanism, a caching mechanism, cross-source validation, completion and correction, and automatic updates, along with detailed external API documentation, a data health monitoring dashboard, and a management platform WebUI."
originalDescription: "面向 A 股的统一股票数据整合 API，聚合 OpenTDX、efinance、mootdx、AkShare、Tushare 等等 数据源，通过统一接口提供更可靠的行情数据。内置 fallback机制、缓存机制、跨源校验、补全与纠错、自动更新，并附详细对外API文档、带数据健康监控面板 和 管理平台 WebUI。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/williamxhero/QuoteMux"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 13
forks: 1
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-22T10:17:04Z"
lastCommitAt: "2026-12-10T18:47:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 45
maintainers: ["williamxhero"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd91dc2b5382bcf75b49c6534cbca970ae5047573ec4a5888c0bbee7e7d088c9/williamxhero/QuoteMux"
---

# What is QuoteMux

In short, `QuoteMux` is a **super aggregator for financial market data**.

It is not another new wheel like `Tushare` or `AkShare`. Instead, it **integrates all of the common underlying data sources you already use, such as `Tushare`, `AkShare`, `eFinance`, and `OpenTdx`, into one place**. It provides all the data-fetching capabilities of these libraries and adds **configurable local caching**.

**Why use it? Mainly to solve the many problems that come with connecting directly to various data sources:**

- **Instability and incomplete data:** A single data source often returns errors, or certain specific data cannot be obtained.
- **Inconsistent interfaces:** Switching data sources means rewriting the integration code, and dependencies easily conflict.
- **No caching and call limits:** Many underlying libraries have no caching, so calling them a few too many times can get your IP blocked or your call rate restricted.

`QuoteMux` adds a layer on top of these underlying libraries. Your business code and HTTP API only need to interact with `QuoteMux`'s **single stable interface**, which fully decouples your system from any specific data source.
