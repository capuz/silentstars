---
repo: "WendellAdriel/laravel-idempotency"
name: "laravel-idempotency"
description: "HTTP Idempotency Middleware for Laravel applications"
readmeQualityOk: true
url: "https://github.com/WendellAdriel/laravel-idempotency"
homepage: "https://laravel-idempotency.wendelladriel.com"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["api", "http", "http-requests", "idempotency", "laravel", "laravel-package"]
stars: 170
forks: 9
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 6
recentReleases: 1
createdAt: "2026-04-21T17:54:48Z"
lastCommitAt: "2026-12-10T15:56:26Z"
lastReleaseAt: "2026-10-09T18:07:26Z"
status: "thriving"
tags: ["funded"]
healthScore: 90
undervaluedScore: 23
maintainers: ["WendellAdriel", "dependabot[bot]", "SeadSilajdzic"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1217261673/3d4137c5-8337-4469-b6b0-dfb4888bd68a"
fundingLinks: ["GITHUB:https://github.com/WendellAdriel", "CUSTOM:https://www.paypal.me/wendelladriel"]
---

HTTP idempotency middleware for Laravel applications

## Other frameworks

This repository also holds the same middleware for Laravel Go and Laravel Rust:

| Framework | Package | Docs |
| --- | --- | --- |
| Laravel PHP | `wendelladriel/laravel-idempotency` | [PHP docs](https://laravel-idempotency.wendelladriel.com/php/overview) |
| Laravel Go | [`github.com/WendellAdriel/laravel-idempotency/go`](https://github.com/WendellAdriel/laravel-idempotency/blob/HEAD/go) | [Go docs](https://laravel-idempotency.wendelladriel.com/go/overview) |
| Laravel Rust | [`laravel-rust-idempotency`](https://github.com/WendellAdriel/laravel-idempotency/blob/HEAD/rust) | [Rust docs](https://laravel-idempotency.wendelladriel.com/rust/overview) |

## Installation

You can install the package via composer:

```bash
composer require wendelladriel/laravel-idempotency
```

You can publish the config file with:

```bash
php artisan vendor:publish --tag="idempotency"
```

## Usage

Attach the middleware to routes that create or update data:
