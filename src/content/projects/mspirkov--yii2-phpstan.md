---
repo: "mspirkov/yii2-phpstan"
name: "yii2-phpstan"
description: "PHPStan extension for Yii2 with advanced static analysis, type inference, and framework-specific rules."
readmeQualityOk: true
url: "https://github.com/mspirkov/yii2-phpstan"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["php", "php7", "php8", "phpstan-extension", "yii", "yii2", "yii2-extension", "static-analysis", "code-quality", "phpstan"]
stars: 25
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-07-04T12:00:12Z"
lastCommitAt: "2026-12-26T10:30:15Z"
lastReleaseAt: "2026-07-16T15:41:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 43
maintainers: ["mspirkov", "dependabot[bot]", "fetus-hina"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1289163290/6e8d6829-5e9f-473b-b2fa-432907df9531"
discussionCount: 0
---

# PHPStan extension for Yii2

[PHPStan](https://phpstan.org) extension for [Yii2](https://github.com/yiisoft/yii2) with type inference and framework-specific rules. It resolves the types of `Yii::$app` components, the DI container and behaviors from your application configs and code, and finds mistakes in model rules, widget options, ActiveRecord queries and views.

## Support

If you like this project, give it a ⭐ on [GitHub](https://github.com/mspirkov/yii2-phpstan) — it helps others
discover it.

## Installation

> **Important**
>
>
> The newer your [PHP](https://www.php.net), [Yii2](https://www.yiiframework.com) and [PHPStan](https://phpstan.org), the more accurate the analysis.

```bash
php composer.phar require --dev mspirkov/yii2-phpstan
```

With [`phpstan/extension-installer`](https://github.com/phpstan/extension-installer), the package is enabled automatically. Otherwise, include it in `phpstan.neon`:

```neon
includes:
    - vendor/mspirkov/yii2-phpstan/extension.neon
```

### Upgrading

See [UPGRADE.md](https://github.com/mspirkov/yii2-phpstan/blob/HEAD/UPGRADE.md) to upgrade between versions or from `mspirkov/yii2-phpstan-rules`, the package's former name.
