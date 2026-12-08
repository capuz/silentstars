---
repo: "php-stubs/wordpress-stubs"
name: "wordpress-stubs"
description: "Up-to-date WordPress function and class declaration stubs for static analysis by PHPStan"
readmeQualityOk: true
url: "https://github.com/php-stubs/wordpress-stubs"
homepage: "https://packagist.org/packages/php-stubs/wordpress-stubs"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["wordpress", "stubs", "static-analysis", "phpstan", "definitions"]
stars: 212
forks: 27
openIssues: 7
closedIssues: 90
watchers: 3
contributors: 16
recentReleases: 0
createdAt: "2019-08-13T00:26:46Z"
lastCommitAt: "2026-12-08T17:55:55Z"
lastReleaseAt: "2022-09-20T06:03:07Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 92
undervaluedScore: 34
maintainers: ["IanDelMar", "szepeviktor", "s-a-s-k-i-a"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba153c2ff43059cb90a77aed40919bdc695281eea53db7369670d49cfe8b9594/php-stubs/wordpress-stubs"
fundingLinks: ["GITHUB:https://github.com/php-stubs"]
---

> **Important**
>
> ## Need help?
> I build and maintain reliable web applications, with a focus on PHP, WordPress, and software quality.
> 
> If this package helps your team, feel free to reach out for consulting, development work, or sponsorship.

# WordPress Stubs

It provides stub declarations for [WordPress](https://wordpress.org/)
core functions, classes and interfaces, **globals are not included**.
These stubs can help plugin and theme developers leverage static analysis tools
like [PHPStan](https://github.com/phpstan/phpstan).

The stubs are generated from [official WordPress.org release archives](https://wordpress.org/download/releases/)
using [php-stubs/generator](https://github.com/php-stubs/generator).

### Requirements

- PHP 7.4 or 8.0

### Installation

Require this package as a development dependency with [Composer](https://getcomposer.org).

```bash
composer require --dev php-stubs/wordpress-stubs
```

Alternatively you may download `wordpress-stubs.php` directly.

### Usage with PHPStan

```bash
composer require --dev szepeviktor/phpstan-wordpress
```
