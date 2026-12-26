---
repo: "damku999/exception-notifier"
name: "exception-notifier"
description: "Email alerts for Laravel exceptions, with crawler and exception-type filtering. Laravel 8 to 13. By WebMonks Technologies."
readmeQualityOk: true
url: "https://github.com/damku999/exception-notifier"
homepage: "https://webmonks.in"
language: "PHP"
languages: ["PHP"]
languagePcts: [92]
topics: ["email-notifications", "error-monitoring", "exception-handling", "laravel", "laravel-package", "php", "webmonks"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2024-09-12T07:03:14Z"
lastCommitAt: "2026-12-26T23:42:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 40
maintainers: ["damku999"]
openGraphImageUrl: "https://opengraph.githubassets.com/07d296e19135da60edebdd14e13dc19a6b981cacb44beca01049f52a64631e0e/damku999/exception-notifier"
---

# Exception Notifier

Emails you when your Laravel app throws an exception, with rate limiting and filters.

**[Open the interactive guide](https://damku999.github.io/exception-notifier/)** to pick your Laravel version and copy the matching steps.

## Versions

| Laravel | PHP that Laravel supports | This package |
|---|---|---|
| 13 | 8.3 to 8.5 | Tested on PHP 8.5 |
| 12 | 8.2 to 8.5 | Tested on PHP 8.4 |
| 11 | 8.2 to 8.4 | Tested on PHP 8.2 |
| 10 | 8.1 to 8.3 | Tested on PHP 8.1 |
| 9 | 8.0 to 8.2 | Tested on PHP 8.0 |
| 8 | 7.3 to 8.1 | Tested on PHP 7.4 |

Package PHP requirement: `^7.4|^8.0`. The package tests pass on every version marked as tested.

## Setup

### 1. Install

```bash
composer require adaptit-darshan/exception-notifier
```

### 2. Publish the config

Optional from 1.3. On 1.2 and older this step is required.

```bash
php artisan vendor:publish --provider="AdaptItDarshan\ExceptionNotifier\Providers\ExceptionNotifierServiceProvider" --tag=config
```

### 3. Set the recipient

Separate several addresses with commas (1.3 and newer). No email is sent until you set this.

```env
EXCEPTION_NOTIFIER_EMAIL=dev@example.com
```
