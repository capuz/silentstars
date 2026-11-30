---
repo: "itsd0/CryptoPriceList"
name: "CryptoPriceList"
description: "This repository features a Python script that automatically fetches and updates the latest cryptocurrency prices for Bitcoin, Ethereum, and Litecoin every five minutes. Prices are displayed in the README, ensuring real-time updates using the CoinGecko API and GitHub Actions for automation."
readmeQualityOk: true
url: "https://github.com/itsd0/CryptoPriceList"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 7
forks: 39
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2024-09-28T03:18:17Z"
lastCommitAt: "2026-11-30T15:19:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 100
undervaluedScore: 90
maintainers: ["itsd0"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf44a1ad7bfefffa5d032339433142636592d1805ac83d6296d069787f77a2f2/itsd0/CryptoPriceList"
---

# 🚀 CryptoPriceList

A self-updating cryptocurrency price table for your GitHub README. A scheduled GitHub Action fetches prices and 24-hour changes from CoinGecko, regenerates the table, and commits it back to the repository — no server and no API key.

## Features

- 🤖 **Automated Updates**: Refreshed hourly via GitHub Actions (best effort; GitHub may delay scheduled runs)
- 📊 **Readable Table**: USD prices, 24h changes, and consistent trend/status labels
- 📈 **Clear Signals**: Emoji and status indicators derived from one set of thresholds
- 🔧 **Customizable**: Change the tracked coins in `update_prices.py`
- 🛡️ **Failure-Safe**: Network timeouts, retries, tests before writing, and failed runs leave the README untouched
- 💻 **README Display**: Prices shown directly in this repository's README
- 🆓 **Free to Use**: No API keys required, runs entirely on GitHub
- 🧪 **Tested**: Offline unit tests run on every push and pull request

## Tracked Cryptocurrencies

- Bitcoin (BTC)
- Ethereum (ETH)
- Litecoin (LTC)
- Solana (SOL)
- Cardano (ADA)

### 💰 Live Cryptocurrency Prices

---
