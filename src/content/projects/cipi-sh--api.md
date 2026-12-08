---
repo: "cipi-sh/api"
name: "api"
description: "Cipi API integration"
readmeQualityOk: true
url: "https://github.com/cipi-sh/api"
homepage: "https://cipi.sh"
language: "PHP"
languages: ["PHP"]
languagePcts: [99]
topics: ["ai", "api", "api-rest", "automation", "cipi", "crud", "integration", "laravel", "lemp", "linux"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-05T18:41:45Z"
lastCommitAt: "2026-12-08T13:44:03Z"
lastReleaseAt: "2026-04-03T21:12:28Z"
status: "thriving"
tags: []
healthScore: 85
undervaluedScore: 63
maintainers: ["andreapollastri", "claude", "davideprevosto"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b2d6900cc236532d2c06f47e16cec109871c207587766818bf4138d9490ad0e/cipi-sh/api"
---

# Cipi API

Laravel package that exposes a REST API, an MCP server, and Swagger documentation for the [Cipi](https://cipi.sh) server control panel.

## Requirements

- PHP 8.3+
- Laravel 12.41+ or 13
- `laravel/mcp` ^1.0 for the MCP endpoint (installed by `cipi api`)

## Installation

```bash
composer require cipi/api
```

Publish the configuration and assets:

```bash
php artisan vendor:publish --tag=cipi-config
php artisan vendor:publish --tag=cipi-assets
php artisan migrate
```

Seed the API user and create a token:

```bash
php artisan cipi:seed-api-user
php artisan cipi:token-create
```
