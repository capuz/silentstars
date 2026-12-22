---
repo: "stepanenko3/nova-health"
name: "nova-health"
description: "Laravel Nova tool for checking healthy of your Laravel app"
readmeQualityOk: true
url: "https://github.com/stepanenko3/nova-health"
language: "Vue"
languages: ["Vue", "PHP"]
languagePcts: [51, 40]
topics: ["laravel", "laravel-nova", "nova"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2022-05-08T18:50:41Z"
lastCommitAt: "2026-12-22T10:37:07Z"
lastReleaseAt: "2025-02-15T14:18:08Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 40
maintainers: ["stepanenko3"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9e2825dfc0e7f658b0caca618a88853200938a2c4099dee4159acd9891111b5/stepanenko3/nova-health"
---

# Nova Health

## Description

Laravel Nova tool for checking healthy of your Laravel app based on https://github.com/spatie/laravel-health

## Requirements

- `php: ^8.2`
- `laravel/framework: ^12.0|^13.0`
- `laravel/nova: ^5.0`

## Installation

You can install the nova tool in to a Laravel app that uses [Nova](https://nova.laravel.com) via composer:

```bash
composer require stepanenko3/nova-health
```

### Configure

1. Configure spatie/laravel-health [using instructions](https://spatie.be/docs/laravel-health/v1/installation-setup) before continue installing
2. Add your health checks usgin spatie/laravel-health [docs](https://spatie.be/docs/laravel-health/v1/basic-usage/registering-your-first-check)

Next up, you must register the tool with Nova. This is typically done in the `tools` method of the `NovaServiceProvider`.

```php
// in app/Providers/NovaServiceProvder.php

// ...

public function tools()
{
    return [
        // ...
        new \Stepanenko3\NovaHealth\NovaHealth,
    ];
}
```

Publish the config file:

``` bash
php artisan vendor:publish --provider="Stepanenko3\NovaHealth\ToolServiceProvider"
```
