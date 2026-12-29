---
repo: "iprak/yahoofinance"
name: "yahoofinance"
description: "Home Assistant component which allows you to get stock updates from Yahoo finance."
readmeQualityOk: true
url: "https://github.com/iprak/yahoofinance"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["homeassistant-components", "homeassistant", "hacs", "home-assistant", "yahoo-finance", "stock-updates"]
stars: 125
forks: 20
openIssues: 6
closedIssues: 101
watchers: 4
contributors: 10
recentReleases: 0
createdAt: "2020-05-25T12:58:18Z"
lastCommitAt: "2026-12-29T00:15:12Z"
lastReleaseAt: "2021-02-15T00:18:37Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 94
undervaluedScore: 28
maintainers: ["actions-user", "iprak", "MindFreeze"]
openGraphImageUrl: "https://opengraph.githubassets.com/108fb3f06cb5c9d6c55aea9f90a84332c86dbff9445206e56683bbf88008eb2f/iprak/yahoofinance"
---

## Summary

A custom component to display stock information from [Yahoo finance](https://finance.yahoo.com/).

Each symbol gets a sensor and a device of its own. Prices can be shown in a currency other than the one Yahoo reports (target currency). Data is downloaded at regular intervals (scan interval), and a retry is attempted after 20 seconds if a download fails.

Note: ```This integration will mostly only work in US mainland. Data privacy requirements like GDPR can cause requests to fail. This is as of release 1.2.12.```

## Installation

This can be installed through [HACS](https://hacs.xyz/) or by copying all the files from `custom_components/yahoofinance/` to `<config directory>/custom_components/yahoofinance/`. Restart Home Assistant afterwards.

## Configuration

The integration is set up from the UI. Only one Yahoo Finance entry is supported; all symbols are managed inside it.

### Setting up the integration

1. Go to **Settings > Devices & services > Add integration** and pick **Yahoo Finance**.
2. Enter one or more symbols separated by commas, for example `ISTNX, ^SSMI, GBPUSD=X`, and select **Submit**.
