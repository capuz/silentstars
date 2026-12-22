---
repo: "mailtrap/mailtrap-php"
name: "mailtrap-php"
description: "The official mailtrap.io PHP client"
readmeQualityOk: true
url: "https://github.com/mailtrap/mailtrap-php"
homepage: "https://mailtrap.io"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["email", "mail", "mailtrap-io", "php"]
stars: 62
forks: 19
openIssues: 0
closedIssues: 15
watchers: 12
contributors: 13
recentReleases: 0
createdAt: "2023-02-21T12:00:53Z"
lastCommitAt: "2026-12-22T20:12:26Z"
lastReleaseAt: "2023-06-05T08:20:57Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 55
maintainers: ["Rabsztok", "oshchyhol", "gaalferov"]
openGraphImageUrl: "https://opengraph.githubassets.com/01363695b455c49c4cce6b930d5dde89f678a9bc515249ec0abe96ca9fcd287f/mailtrap/mailtrap-php"
---

# Mailtrap PHP client - Official

## Prerequisites

To get the most of this official Mailtrap.io PHP SDK:
- [Create a Mailtrap account](https://mailtrap.io/signup)
- [Verify your domain](https://mailtrap.io/sending/domains)

## Installation
You can install the package via [composer](http://getcomposer.org/)

The Mailtrap API Client is not hard coupled to Guzzle, React, Zend, Symfony HTTP or any other library that sends
HTTP messages. Instead, it uses the [PSR-18](https://www.php-fig.org/psr/psr-18/) client abstraction.

This will give you the flexibility to choose what [HTTP client](https://docs.php-http.org/en/latest/clients.html) you want to use.

If you just want to get started quickly you should run one of the following command (depends on which HTTP client you want to use):
```bash
# With symfony http client (recommend)
composer require railsware/mailtrap-php symfony/http-client nyholm/psr7

# Or with guzzle http client
composer require railsware/mailtrap-php guzzlehttp/guzzle php-http/guzzle7-adapter
```

## Framework integration
If you use a framework, install a bridge package for seamless configuration:
