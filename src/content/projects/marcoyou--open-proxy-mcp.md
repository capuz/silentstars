---
repo: "MarcoYou/open-proxy-mcp"
name: "open-proxy-mcp"
description: "An MCP server for analyzing Korean listed company disclosures, built by a securities analyst. It covers financial statements, earnings forecasts, stock prices, valuation, governance, and shareholder meeting proxy voting analysis, and can be used directly from AI with no installation."
originalDescription: "증권사 애널리스트가 만든 한국 상장사 공시 분석 MCP 서버 — 재무제표·예상실적·주가·밸류에이션·지배구조·주주총회 의결권 분석을 AI에서 바로 무설치 사용."
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/MarcoYou/open-proxy-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["finance", "stewardship", "financial-analysis", "mcp", "proxy-voting", "valuation", "dart", "opendart", "stock-market", "corporate-governance"]
stars: 53
forks: 7
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-19T07:05:07Z"
lastCommitAt: "2026-11-29T12:29:26Z"
lastReleaseAt: "2026-07-20T22:31:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 43
maintainers: ["MarcoYou", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5b89997d064f26831f61f387780b6a5cea210d2e4f3927e65befa87a2d10f97/MarcoYou/open-proxy-mcp"
fundingLinks: ["GITHUB:https://github.com/MarcoYou"]
---

[English](https://github.com/MarcoYou/open-proxy-mcp/blob/HEAD/docs/readme/README.en.md) · [简体中文](https://github.com/MarcoYou/open-proxy-mcp/blob/HEAD/docs/readme/README.zh-CN.md)

[Quick Start](#opm-start) · [Example Questions](#opm-questions) · [Tool List](#opm-tools) · [User Manual PDF](https://github.com/MarcoYou/open-proxy-mcp/blob/HEAD/docs/manual/OpenProxy_사용설명서.pdf)

## 🚀 Quick Start

1. Get a free authentication key from [OpenDART](https://opendart.fss.or.kr/).
2. Replace `YOUR_DART_KEY` in the address below with your issued key. Set the connection name to `open-proxy-mcp` and authentication to **None**. Enter the address containing the key only in the connection settings.

   ```text
   https://open-proxy-mcp.fly.dev/mcp?opendart=YOUR_DART_KEY
   ```

3. In a new chat, select the existing connection and ask “Show me the three most recent disclosures for Samsung Electronics.” If the company name and disclosure list appear, the connection is working.
