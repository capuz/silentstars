---
repo: "roots/wp-config"
name: "wp-config"
description: "Fluent configuration management for WordPress"
readmeQualityOk: true
url: "https://github.com/roots/wp-config"
homepage: "https://roots.io/bedrock/"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["bedrock", "wp-config", "wordpress", "roots", "php"]
stars: 61
forks: 8
openIssues: 0
closedIssues: 3
watchers: 8
contributors: 8
recentReleases: 0
createdAt: "2018-08-06T16:23:16Z"
lastCommitAt: "2026-12-05T19:44:11Z"
lastReleaseAt: "2026-03-21T17:23:26Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 100
undervaluedScore: 37
maintainers: ["retlehs"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/143754413/04eb079b-050b-4eb5-8123-485beba0eb60"
fundingLinks: ["GITHUB:https://github.com/roots"]
---

# wp-config

Fluent configuration management for WordPress

```php
$config = Config::make($rootDir)->bootstrapEnv();

$config
    ->env('WP_ENV', 'production')
    ->env('WP_HOME')
    ->set('WP_DEBUG', true)
    ->when($config->get('WP_ENV') === 'development', function($config) {
        $config
            ->set('SAVEQUERIES', true)
            ->set('SCRIPT_DEBUG', true);
    })
    ->apply();
```

- Fluent API for clean, chainable configuration
- Built-in environment variable loading via `vlucas/phpdotenv`
- Conditional configuration with `when()`
- Instance-scoped hook system for extensible configuration

## Support us

Roots is an independent open source org, supported only by developers like you. Your sponsorship funds [WP Packages](https://wp-packages.org/) and the entire Roots ecosystem, and keeps them independent. Support us by purchasing [Radicle](https://roots.io/radicle/) or [sponsoring us on GitHub](https://github.com/sponsors/roots) — sponsors get access to our private Discord.

## Requirements

- PHP >= 8.1
- Composer

## Installation

```bash
composer require roots/wp-config:^2.0
```
