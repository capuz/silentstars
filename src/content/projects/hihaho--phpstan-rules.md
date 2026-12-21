---
repo: "hihaho/phpstan-rules"
name: "phpstan-rules"
description: "Hihaho PHPStan rules according to our guidelines"
readmeQualityOk: true
url: "https://github.com/hihaho/phpstan-rules"
homepage: "https://guidelines.hihaho.com"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2023-09-20T11:04:58Z"
lastCommitAt: "2026-12-21T14:40:39Z"
lastReleaseAt: "2026-03-01T16:13:28Z"
status: "thriving"
tags: []
healthScore: 83
undervaluedScore: 69
maintainers: ["SanderMuller", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0f75ed119d3155bedb0af652140fbccbbbd241e3337c860941646462a1fc8bf/hihaho/phpstan-rules"
---

# Hihaho PHPStan rules

Code review keeps catching the same Laravel mistakes: a `dd()` left in a controller, a request field read without validation, an index added to a huge table inside a deploy. These PHPStan rules report them at analyse time, following [Hihaho's Laravel guidelines](https://guidelines.hihaho.com/laravel.html).

For auto-fixes of class-naming and route-group conventions, see [`hihaho/rector-rules`](https://github.com/hihaho/rector-rules).

## Requirements

- PHP 8.4 or higher
- PHPStan 2.1.8 or higher
- Laravel 12.x or 13.x (via `illuminate/support` and `illuminate/database`)

The rules need no Laravel extension for PHPStan. The Laravel type extensions and the presets are tested under both [larastan](https://github.com/larastan/larastan) and [calebdw/phpstan-laravel](https://github.com/calebdw/phpstan-laravel).

## Installation

```bash
composer require --dev hihaho/phpstan-rules
```

With [`phpstan/extension-installer`](https://github.com/phpstan/extension-installer) the rules register themselves. Without it, include the extension in your `phpstan.neon`:

```neon
includes:
    - vendor/hihaho/phpstan-rules/extension.neon
```
