---
repo: "scalar/laravel"
name: "laravel"
description: "Scalar API References in Laravel"
readmeQualityOk: true
url: "https://github.com/scalar/laravel"
homepage: "https://github.com/scalar/scalar"
language: "PHP"
languages: ["PHP"]
languagePcts: [72]
topics: ["laravel", "openapi", "scalar", "swagger", "swagger-ui"]
stars: 77
forks: 7
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 6
recentReleases: 2
createdAt: "2024-09-09T13:59:29Z"
lastCommitAt: "2026-12-07T10:29:49Z"
lastReleaseAt: "2026-11-30T11:57:54Z"
status: "thriving"
tags: []
healthScore: 88
undervaluedScore: 43
maintainers: ["hanspagel", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3916106b1cc1773c8ce3db149d1c140400a7080d68d750815caa6ef2898e2862/scalar/laravel"
---

# Scalar for Laravel

Use your OpenAPI documents to render modern API references in Laravel

## Installation

Requires Laravel 12 or 13 and PHP 8.2 or newer (PHP 8.3 or newer for Laravel 13).

Install the package via Composer:

```bash
composer require scalar/laravel
```

Then run the install command to publish the config file and finish setup:

```bash
php artisan scalar:install
```

That’s everything you need to get started. Prefer to publish things manually? You can:

```bash
# Publish the config file to config/scalar.php
php artisan vendor:publish --tag="scalar-config"

# Publish the Blade views (only needed if you want to customize them)
php artisan vendor:publish --tag="scalar-views"
```

## Usage

You’ll need an OpenAPI (formerly Swagger) document to render your API reference. Several packages can generate one from your Laravel app:

* [dedoc/scramble](https://github.com/dedoc/scramble)
* [knuckleswtf/scribe](https://github.com/knuckleswtf/scribe)
* [vyuldashev/laravel-openapi](https://github.com/vyuldashev/laravel-openapi)

Point Scalar at your document in `config/scalar.php`. You can provide it in three ways:
