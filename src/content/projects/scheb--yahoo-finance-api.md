---
repo: "scheb/yahoo-finance-api"
name: "yahoo-finance-api"
description: "PHP client for Yahoo Finance API 📈"
readmeQualityOk: true
url: "https://github.com/scheb/yahoo-finance-api"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["yahoo-finance", "yahoo", "stocks", "finance", "exchange-rates", "php", "stock-quotes", "stock-market"]
stars: 328
forks: 63
openIssues: 0
closedIssues: 41
watchers: 29
contributors: 12
recentReleases: 0
createdAt: "2014-01-18T21:19:01Z"
lastCommitAt: "2026-11-29T12:29:28Z"
lastReleaseAt: "2018-04-05T21:52:35Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 75
undervaluedScore: 22
maintainers: ["scheb", "imshibaji"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/16034236/e4618080-b4ef-11ea-8ca8-c40a84fe764c"
fundingLinks: ["GITHUB:https://github.com/scheb"]
---

scheb/yahoo-finance-api
=======================

**This is a PHP client for Yahoo Finance API.**

Since YQL APIs have been discontinued in November 2017, this client is using non-official API endpoints for quotes, search and historical data.

> **Warning**
>
> These non-official APIs cannot be assumed stable and might break any time. Also, you might violate Yahoo's terms of
> service. So use them at your own risk.

- [Installation](#installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Version Guidance](#version-guidance)
- [License](#license)
- [Contributing](#contributing)
- [Support Me](#support-me)

## Installation

Download via Composer:

```bash
composer require scheb/yahoo-finance-api
```

Alternatively, you can also add the package directly to composer.json:

```json
{
    "require": {
        "scheb/yahoo-finance-api": "^5"
    }
}
```

and then tell Composer to install the package:

```bash
composer update scheb/yahoo-finance-api
```
