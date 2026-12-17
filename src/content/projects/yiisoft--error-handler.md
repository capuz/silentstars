---
repo: "yiisoft/error-handler"
name: "error-handler"
description: "Framework independent advanced error handler"
readmeQualityOk: true
url: "https://github.com/yiisoft/error-handler"
homepage: "https://www.yiiframework.com/"
language: "PHP"
languages: ["PHP"]
languagePcts: [91]
topics: ["yii3", "error", "middleware", "hacktoberfest", "error-handling", "psr-15"]
stars: 22
forks: 16
openIssues: 4
closedIssues: 40
watchers: 13
contributors: 30
recentReleases: 0
createdAt: "2020-11-04T15:41:14Z"
lastCommitAt: "2026-12-17T22:59:00Z"
lastReleaseAt: "2025-08-19T10:06:54Z"
status: "thriving"
tags: ["legacy_hero", "funded", "fork_magnet"]
healthScore: 87
undervaluedScore: 56
maintainers: ["samdark", "vjik", "roxblnfk"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f653ffeb2a24dbeecae67136805065e587ca802e964fd7553e2c513449aabf4/yiisoft/error-handler"
fundingLinks: ["GITHUB:https://github.com/yiisoft", "OPEN_COLLECTIVE:https://opencollective.com/yiisoft"]
---

The package provides advanced error handling. The features are:

- PSR-15 middleware for catching unhandled errors.
- PSR-15 middleware for mapping certain exceptions to custom responses.
- Production and debug modes.
- Debug mode displays details, stacktrace, has dark and light themes and handy buttons to search for error without typing.  
- Takes PHP settings into account.
- Handles out of memory errors, fatals, warnings, notices and exceptions.
- Can use any PSR-3 compatible logger for error logging.
- Detects response format based on mime type of the request.
- Supports responding with HTML, plain text, JSON, XML and headers out of the box.
- Has ability to implement your own error rendering for additional types.
- [Friendly exceptions](https://github.com/yiisoft/friendly-exception/) support.

## Requirements

- PHP 8.1 - 8.6.
- `mbstring` PHP extension.

## Installation

The package could be installed with [Composer](https://getcomposer.org):

```shell
composer require yiisoft/error-handler
```

## General usage

Creating an error handler:
