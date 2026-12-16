---
repo: "pselamy/polymarket-insider-tracker"
name: "polymarket-insider-tracker"
description: "Detect potential insider trading activity on Polymarket prediction markets by tracking suspicious wallet behavior patterns - fresh wallets, unusual sizing, and niche market entries"
readmeQualityOk: true
url: "https://github.com/pselamy/polymarket-insider-tracker"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 214
forks: 51
openIssues: 31
closedIssues: 65
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2026-01-04T18:10:50Z"
lastCommitAt: "2026-12-16T01:03:25Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 37
maintainers: ["pselamy", "selamy-labs-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0714a18e38604874a3f2eaa4a10a46600f4dd2df51e74834f10186ca43acc7e/pselamy/polymarket-insider-tracker"
---

# Polymarket Insider Tracker

**Monitor public Polymarket trades for size anomalies, niche-market context, and wallet observations.**

Near-real-time monitoring of suspicious Polymarket trading patterns (size anomalies relative to usable 24-hour market volume with niche-market context, low-activity proxy-wallet observations, and best-effort funding-chain enrichment), heuristic risk scoring with versioned `004.1` evidence envelopes, and deduplicated Discord/Telegram alert delivery.

---

## Supported Runtime

- CPython 3.11, 3.12, and 3.13 are supported. Python 3.10 and 3.14+ are intentionally rejected by
  project metadata until their complete locked matrices are approved.
- Ubuntu 24.04 x86_64 is the blocking Linux reference environment. This does not certify every Linux
  distribution, libc, or architecture.
- Apple Silicon macOS (`arm64`) is supported with local
  release evidence with Docker services.
- uv `>=0.11,<0.12` and the checked-in `uv.lock` define reproducible installation. CI installs uv
  0.11.26 exactly; later uv versions must first be admitted by an approved support change.
