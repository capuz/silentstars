---
repo: "kirschbaum-development/laravel-openapi-validator"
name: "laravel-openapi-validator"
description: "Validate your APIs against your OpenAPI spec"
readmeQualityOk: true
url: "https://github.com/kirschbaum-development/laravel-openapi-validator"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 58
forks: 15
openIssues: 0
closedIssues: 10
watchers: 17
contributors: 30
recentReleases: 0
createdAt: "2020-09-25T00:37:05Z"
lastCommitAt: "2026-12-29T17:07:49Z"
lastReleaseAt: "2023-06-26T17:27:29Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 35
maintainers: ["ampagent", "luisdalmolin", "Aschenbath"]
openGraphImageUrl: "https://opengraph.githubassets.com/4facbda6263d985541a1292f8a21e6268712200c0b20f2cc8cfd593be05a10ee/kirschbaum-development/laravel-openapi-validator"
---

Using an OpenAPI spec is a great way to create and share a contract to which your API adheres. This package will automatically verify both the request and response used in your integration and feature tests wherever the Laravel HTTP testing methods (`->get('/uri')`, etc) are used.

Behind the scenes this package connects the [Laravel HTTP helpers](https://laravel.com/docs/13.x/http-tests) to [The PHP League's OpenAPI Validator](https://github.com/thephpleague/openapi-psr7-validator).

## Installation

The package supports Laravel 12 on PHP 8.2–8.5 and Laravel 13 on PHP 8.3–8.6.

You can install the package via composer:

```bash
composer require --dev kirschbaum-development/laravel-openapi-validator
```

## Setup

In any feature/integration test (such as those that extend the framework's `Tests\TestCase` base class), add the `ValidatesOpenApiSpec` trait:

```php
use Kirschbaum\OpenApiValidator\ValidatesOpenApiSpec;

class HttpTest extends TestCase
{
    use ValidatesOpenApiSpec;
}
```
