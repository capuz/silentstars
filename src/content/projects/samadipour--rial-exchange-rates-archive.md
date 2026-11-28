---
repo: "SamadiPour/rial-exchange-rates-archive"
name: "rial-exchange-rates-archive"
description: "Archive of Iranian Rial currency conversion rate from https://bonbast.com"
readmeQualityOk: true
url: "https://github.com/SamadiPour/rial-exchange-rates-archive"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["archived", "bonbast", "currency", "exchage-rates", "historical-data", "rial"]
stars: 67
forks: 8
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2024-01-02T08:23:24Z"
lastCommitAt: "2026-11-28T12:08:22Z"
lastReleaseAt: "2026-11-28T07:22:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 57
maintainers: ["actions-user", "SamadiPour"]
openGraphImageUrl: "https://opengraph.githubassets.com/b56d8ac1bc674538e84a2d74e8a9b57d97cda2ff65411ceb466e89fff772345c/SamadiPour/rial-exchange-rates-archive"
---

# Rial Exchange Rates Archive

This repository serves as the archive for Iranian Rial (IRR) currency conversion rates sourced
from [bonbast.com](https://bonbast.com/). The exchange rates are automatically updated every day using a GitHub Actions
workflow.

The primary goal of this repository is to maintain a comprehensive historical record of Iranian Rial exchange rates over
time.

Please note that all prices in this repository are in `Toman`.

## Table of Contents

- [Structure](#structure)
    * [`{year}/{month}/{day}` file model](#yearmonthday-file-model)
    * [`full` file model](#full-file-model)
- [Files](#files)
- [Usage](#usage)
    * [Getting exchange rates for specific date](#getting-exchange-rates-for-specific-date)
    * [Converting `full` file to date-price map/dict](#converting-full-file-to-date-price-mapdict)
    * [Converting `full` files to array/list](#converting-full-files-to-arraylist)
- [Currencies](#currencies)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)
