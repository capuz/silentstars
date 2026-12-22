---
repo: "yii2-extensions/psr-bridge"
name: "psr-bridge"
description: "PSR-7 and PSR-15 bridge for Yii2 applications, with support for long-running workers."
readmeQualityOk: true
url: "https://github.com/yii2-extensions/psr-bridge"
homepage: "https://yii2-framework.github.io/docs/extensions/psr-bridge/"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["emitter", "psr7", "frankenphp", "roadrunner", "worker", "stateless", "yii2", "yii2-extensions", "php", "psr-15"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 10
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2025-07-13T16:05:23Z"
lastCommitAt: "2026-12-22T12:46:40Z"
lastReleaseAt: "2026-10-17T21:05:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 80
maintainers: ["terabytesoftw", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/db442af8c233fadfe67c6b8131a013318f48251bc93379b91aa56a67b430a9d8/yii2-extensions/psr-bridge"
fundingLinks: ["GITHUB:https://github.com/terabytesoftw"]
discussionCount: 1
---

Run a Yii application with PSR-7 requests and responses, including long-running workers. The bridge provides a PSR-15
request handler, Yii request/response adapters, upload conversion, and a streaming SAPI emitter.

## Available deployment options

### High-Performance Worker Mode

Long-running PHP workers for higher throughput and lower latency.

## Features

### Installation

Requires the `filter` and `mbstring` PHP extensions. Install a PSR-7/PSR-17 implementation alongside the bridge; the
example uses HttpSoft:

```bash
composer require yii2-extensions/psr-bridge:^0.5 httpsoft/http-message
```

See [installation](https://github.com/yii2-extensions/psr-bridge/blob/main/docs/installation.md).

### Quick start

In an existing Yii application, use this entry script in place of the usual `Application::run()`. The example assumes
`web/index.php`, Composer dependencies, and the application's `config/web.php` with its routes and secret
`request.cookieValidationKey` already configured.
