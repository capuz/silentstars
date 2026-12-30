---
repo: "usestring/web-data-frontier-benchmark"
name: "web-data-frontier-benchmark"
description: "Compare web access APIs (web unblockers / scrape APIs) head-to-head against a fixed suite of ~90 real-world, hard-to-scrape URLs"
readmeQualityOk: true
url: "https://github.com/usestring/web-data-frontier-benchmark"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["scraping", "webdata", "benchmark", "evaluation", "proxy", "web-scraping"]
stars: 40
forks: 11
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 8
recentReleases: 0
createdAt: "2026-07-08T21:15:43Z"
lastCommitAt: "2026-12-30T11:05:09Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 35
maintainers: ["EllAchE", "jonathanvic1", "Rasbora1337"]
openGraphImageUrl: "https://opengraph.githubassets.com/56c47c20e4aa23a5945055b4dc954b8891e125a15b68ac7bb25dc02cb6b9a5f6/usestring/web-data-frontier-benchmark"
---

# Web Data Frontier Benchmark

Compare web access APIs (web unblockers / scrape APIs) head-to-head against a fixed suite of 100
real-world, bot-protected URLs spanning 16 industries (Amazon, Walmart, Zillow, Cloudflare/PerimeterX-guarded
retail and travel sites, etc. — see [Target sites](#target-sites) for the full list). Each provider is sent
the same URLs; a request **passes** when the API returns a `2xx` status **and** the response body contains
the page's expected text.

Read the full write-up: [The Web Scraping Benchmark Problem](https://www.usestring.ai/blog/web-scraping-benchmark-problem).

## Results

Official run: **December 29, 2026** (100 targets × 5 attempts × 19 providers = 9,500 requests;
raw data in [`official_results/benchmark-2026-12-29T23-36-59-172Z.json`](https://github.com/usestring/web-data-frontier-benchmark/blob/HEAD/official_results/benchmark-2026-12-29T23-36-59-172Z.json)).
