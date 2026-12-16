---
repo: "ergebnis/phpstan-rules"
name: "phpstan-rules"
description: "👓 Provides a composer package with rules for phpstan/phpstan."
readmeQualityOk: true
url: "https://github.com/ergebnis/phpstan-rules"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["phpstan", "phpstan-rules"]
stars: 462
forks: 24
openIssues: 1
closedIssues: 38
watchers: 6
contributors: 16
recentReleases: 0
createdAt: "2018-11-13T11:42:12Z"
lastCommitAt: "2026-12-16T16:47:09Z"
lastReleaseAt: "2019-05-02T12:46:48Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 99
undervaluedScore: 36
maintainers: ["localheinz", "dependabot[bot]", "ergebnis-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/31f2e3cb739c7312f686df8d81f5270dec0dbe9db3e87149c17b0d9845275e64/ergebnis/phpstan-rules"
---

# phpstan-rules

This project provides a [`composer`](https://getcomposer.org) package with rules for [`phpstan/phpstan`](https://github.com/phpstan/phpstan).

## Installation

Run

```sh
composer require --dev ergebnis/phpstan-rules
```

## Usage

All of the [rules](https://github.com/ergebnis/phpstan-rules#rules) provided (and used) by this library are included in [`rules.neon`](https://github.com/ergebnis/phpstan-rules/blob/HEAD/rules.neon).

When you are using [`phpstan/extension-installer`](https://github.com/phpstan/extension-installer), `rules.neon` will be automatically included.

Otherwise you need to include `rules.neon` in your `phpstan.neon`:

```neon
includes:
	- vendor/ergebnis/phpstan-rules/rules.neon
```

💡 You probably want to use these rules on top of the rules provided by:

- [`phpstan/phpstan`](https://github.com/phpstan/phpstan)
- [`phpstan/phpstan-deprecation-rules`](https://github.com/phpstan/phpstan-deprecation-rules)
- [`phpstan/phpstan-strict-rules`](https://github.com/phpstan/phpstan-strict-rules)

## Rules

This package provides the following rules for use with [`phpstan/phpstan`](https://github.com/phpstan/phpstan):
