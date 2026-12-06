---
repo: "descope/descope-php"
name: "descope-php"
description: "PHP library used to integrate with Descope"
readmeQualityOk: true
url: "https://github.com/descope/descope-php"
homepage: "https://docs.descope.com"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["authentication", "descope", "php", "sdk", "sdk-php"]
stars: 48
forks: 5
openIssues: 1
closedIssues: 6
watchers: 6
contributors: 22
recentReleases: 0
createdAt: "2023-05-23T03:52:32Z"
lastCommitAt: "2026-12-06T12:26:18Z"
lastReleaseAt: "2025-11-29T19:23:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 48
maintainers: ["descope[bot]", "descope-release-bot[bot]", "omercnet"]
openGraphImageUrl: "https://opengraph.githubassets.com/754d411f06c5bb3bc53fae39b9b7309a4a4bd09693e47bcf547686ad7e2feea0/descope/descope-php"
---

# <a title="Descope PHP SDK" href="https://www.php.net/"><img width="64" alt="php logo" src="https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg"></a> by Descope

## Overview

The Descope SDK for PHP provides convenient access to Descope authentication. You can read more on the [Descope Website](https://descope.com).

## Getting started

### Requirements

- [PHP 7.3+](https://www.php.net/)
- ML-DSA-44 session tokens need PHP 8.4+ linked against OpenSSL 3.5+ (see [Session Management](#session-management))

### Installation

Install the package with `Composer`:

```
composer require descope/descope-php
```

You'll need to set up a `.env` file in the root directory with your Descope Project ID, which you can get from the [Console](https://app.descope.com/settings/project) like this:

```
DESCOPE_PROJECT_ID=<Descope Project ID>
DESCOPE_MANAGEMENT_KEY=<Descope Management Key>
# Optional, only needed for authentication methods with disabled public access
DESCOPE_AUTH_MANAGEMENT_KEY=<Descope Auth Management Key>
```
