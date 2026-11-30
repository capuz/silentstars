---
repo: "adanos-software/free-ticker-database"
name: "free-ticker-database"
description: "Free global stock & ETF ticker reference database - 60k+ tickers, 80+ exchanges, 80+ countries"
readmeQualityOk: true
url: "https://github.com/adanos-software/free-ticker-database"
homepage: "https://adanos.org/ticker-database/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["data", "etf", "finance", "stocks"]
stars: 32
forks: 6
openIssues: 0
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-30T19:59:59Z"
lastCommitAt: "2026-11-30T19:29:05Z"
lastReleaseAt: "2026-04-13T08:00:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 51
maintainers: ["alexander-schneider", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/170c103d82aa5d74d6f5f972ab976b1148934a515b36c310a8aabb2df8dba467/adanos-software/free-ticker-database"
---

# Free Global Ticker Database

Free stock and ETF ticker reference data with collision-safe core listings, legacy primary tickers, listing-keyed venue rows, aliases, ISIN/WKN identifiers, cross-listings, and coverage reports.

## Snapshot

| Metric | Value | Meaning |
|---|---:|---|
| Core listings | 63,634 | Rows in `data/core_listings.csv`; one collision-safe core row per security keyed by `listing_key`. |
| Primary tickers | 65,695 | Rows in `data/tickers.csv`; one primary row per security. |
| Full listing rows | 97,774 | Rows in `data/listings.csv`; venue-level rows keyed by `listing_key`, including cross/secondary listings. |
| Stocks | 48,844 | Primary ticker rows where `asset_type=Stock`. |
| ETFs | 16,851 | Primary ticker rows where `asset_type=ETF`. |
| Exchanges | 86 | Distinct primary-listing exchange codes in `data/tickers.csv`. |
| Countries | 96 | Distinct non-empty `country` values in `data/tickers.csv`. |
| Aliases | 129,512 | Rows in `data/aliases.csv`; structured alias/name/identifier lookup rows. |
