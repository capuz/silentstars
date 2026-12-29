---
repo: "tiny-blocks/currency"
name: "currency"
description: "Models ISO-4217 currencies as a PHP enum, with per-currency fraction digit resolution."
readmeQualityOk: true
url: "https://github.com/tiny-blocks/currency"
homepage: "https://tiny-blocks.github.io/currency/"
language: "PHP"
languages: ["PHP"]
languagePcts: [90]
topics: ["php", "currency", "iso-4217", "tiny-blocks", "value-object", "open-source", "enum", "currency-codes", "money"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2022-07-25T01:23:51Z"
lastCommitAt: "2026-12-29T15:44:35Z"
lastReleaseAt: "2026-08-07T00:29:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 60
maintainers: ["gustavofreze"]
openGraphImageUrl: "https://opengraph.githubassets.com/29100f0978038ab1ded0f43569185f7b84f711d3ca65627850e7de559965ae26/tiny-blocks/currency"
---

# Currency

Documentation: [tiny-blocks.github.io/currency](https://tiny-blocks.github.io/currency/)

* [Overview](#overview)
* [Installation](#installation)
* [How to use](#how-to-use)
    + [Creating](#creating)
        - [from](#from)
        - [tryFrom](#tryfrom)
        - [fromNumericCode and tryFromNumericCode](#fromnumericcode-and-tryfromnumericcode)
    + [Reading](#reading)
        - [name and value](#name-and-value)
        - [cases](#cases)
        - [numericCode](#numericcode)
        - [getFractionDigits](#getfractiondigits)
        - [isFund](#isfund)
        - [isWithdrawn](#iswithdrawn)
* [License](#license)
* [Contributing](#contributing)

## Overview

An enum with the [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html) currency codes and the number of fraction
digits of each one, so an amount is never rounded to two digits when the currency has zero, three, or four.

Codes for which ISO 4217 defines no number of fraction digits, such as precious metals and testing codes, are not
included. The library does not hold amounts, exchange rates, or symbols.

## Installation

```bash
composer require tiny-blocks/currency
```
