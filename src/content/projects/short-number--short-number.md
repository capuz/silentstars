---
repo: "short-number/short-number"
name: "short-number"
description: "Lightweight package that shortens given number by taking digits and adding K, M, B or T after them. For example 1234 will be formatted to 1K and 20244023 to 20M. Package supports multiple languages"
readmeQualityOk: true
url: "https://github.com/short-number/short-number"
homepage: "https://short-number.serhiicho.com/"
language: "PHP"
languages: ["PHP"]
languagePcts: [99]
topics: ["php", "composer-package", "datetime", "packagist", "package", "docker", "podman"]
stars: 6
forks: 3
openIssues: 17
closedIssues: 20
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2019-12-14T07:24:55Z"
lastCommitAt: "2026-12-02T09:29:41Z"
lastReleaseAt: "2022-01-27T16:15:00Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero"]
healthScore: 83
undervaluedScore: 82
maintainers: ["SerhiiCho", "ElectLive", "OpenDeernet"]
openGraphImageUrl: "https://opengraph.githubassets.com/72316e937cc5eedfe50f55f2487b060feb0a0da0371ddaacdfd743eabe159f4e/short-number/short-number"
discussionCount: 1
---

# Short Number

Lightweight package shortens given number to a short representation of it. For example **1234** will be formatted to **1k** and **20244023** to **20m**. Package supports multiple languages and can be easily extended with new languages.

### Follow the [full documentation](https://short-number.serhiicho.com/) for this package

## Requirements

If you use Podman or Docker then requirements are already satisfied by the container image. Otherwise, make sure you have the following installed:

- PHP 8.1 or higher
- `mbstring` extension (used for the `upperCase` option)

## Installation

```bash
composer require serhii/short-number
```

## Usage

```php
use Serhii\ShortNumber\Number;

Number::short(0);         // '0'
Number::short(999);       // '999'
Number::short(1234);      // '1k'
Number::short(5_935_235); // '5m'
Number::short(-1234);     // '-1k'
```

Numbers below `1000` are returned as is. Numbers are shortened up to 18 digits (`999 quadrillion`), anything larger throws `Serhii\ShortNumber\Exceptions\LargeNumberException`.

## Languages

English is used by default. Set another language once before calling `Number::short()`:
