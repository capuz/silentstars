---
repo: "AlexanderBuzz/xrpl-php"
name: "xrpl-php"
description: "A PHP library to interact with the XRP Ledger (XRPL) blockchain"
readmeQualityOk: true
url: "https://github.com/AlexanderBuzz/xrpl-php"
language: "PHP"
languages: ["PHP"]
languagePcts: [95]
stars: 11
forks: 5
openIssues: 1
closedIssues: 41
watchers: 4
contributors: 7
recentReleases: 0
createdAt: "2022-03-28T23:06:22Z"
lastCommitAt: "2026-12-11T19:54:06Z"
lastReleaseAt: "2023-06-21T09:27:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 74
maintainers: ["AlexanderBuzz", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f2b22bc333434a03f8d16a27c5f9e8be7b9ba11a68c9bd3d52275ef97866be7d/AlexanderBuzz/xrpl-php"
---

# PHP XRPL

PHP SDK / Client Library to interact with the XRP Ledger. It offers all the functionality available in the JavaScript 
and Java Versions emphasizing robustness and code readability for those interested in looking under the 
hood and getting into the nitty-gritty of XRPL development.

## Features

1. XRP Ledger / rippled version 3.5.0 compatible
2. Managing & creating keys and wallets
3. Submitting transactions to the XRP Ledger
4. Sending requests to observe the ledger
5. Creating and signing transactions (e.g. Payments) to modify the ledger state
6. Parsing ledger data into more convenient formats
7. Every transaction and ledger entry flag as a named constant

## Installation

This library is installable via [Composer](https://getcomposer.org/):

`composer require hardcastle/xrpl_php`

## Requirements

This library requires PHP 8.2 or later and two PHP extensions:

- [bcmath](https://www.php.net/manual/en/book.bc.php) — used directly for the
  ledger's fixed point arithmetic.
- [gmp](https://www.php.net/manual/en/book.gmp.php) — required by
  `simplito/elliptic-php`, which does the secp256k1 signing. Composer will
  refuse to install without it.
