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
stars: 34
forks: 6
openIssues: 0
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-30T19:59:59Z"
lastCommitAt: "2026-12-18T09:56:55Z"
lastReleaseAt: "2026-04-13T08:00:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 52
maintainers: ["alexander-schneider", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/45c22f8fa1d442f19e4af81dd25344056ebe96915ed6f5e5412d6dafb85018c6/adanos-software/free-ticker-database"
---

# Free Global Ticker Database

Free stock and ETF ticker reference data with collision-safe core listings, legacy primary tickers, listing-keyed venue rows, aliases, ISIN/WKN identifiers, cross-listings, and coverage reports.

## Snapshot

| Metric | Value | Meaning |
|---|---:|---|
| Core listings | 64,222 | Rows in `data/core_listings.csv`; one collision-safe core row per security keyed by `listing_key`. |
| Primary tickers | 66,044 | Rows in `data/tickers.csv`; one primary row per security. |
| Full listing rows | 98,734 | Rows in `data/listings.csv`; venue-level rows keyed by `listing_key`, including cross/secondary listings. |
| Stocks | 48,819 | Primary ticker rows where `asset_type=Stock`. |
| ETFs | 17,225 | Primary ticker rows where `asset_type=ETF`. |
| Exchanges | 86 | Distinct primary-listing exchange codes in `data/tickers.csv`. |
| Countries | 97 | Distinct non-empty `country` values in `data/tickers.csv`. |
| Aliases | 130,423 | Rows in `data/aliases.csv`; structured alias/name/identifier lookup rows. |
