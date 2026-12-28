---
repo: "psalm/psalm-plugin-laravel"
name: "psalm-plugin-laravel"
description: "Security-focused Laravel static analyser"
readmeQualityOk: true
url: "https://github.com/psalm/psalm-plugin-laravel"
homepage: "https://psalm.github.io/psalm-plugin-laravel/"
language: "PHP"
languages: ["PHP"]
languagePcts: [99]
topics: ["psalm", "psalm-plugin", "laravel", "static-analysis", "php", "php-static-analysis", "security", "security-audit"]
stars: 352
forks: 83
openIssues: 26
closedIssues: 1022
watchers: 9
contributors: 46
recentReleases: 0
createdAt: "2019-02-18T23:11:27Z"
lastCommitAt: "2026-12-28T11:51:15Z"
lastReleaseAt: "2019-03-19T15:50:43Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 99
undervaluedScore: 41
maintainers: ["alies-dev", "pawell67"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fa7a408a11d7d8c98b50b902528bc99eeece1b8e443c3a9ea77e7e32a8a0e12/psalm/psalm-plugin-laravel"
fundingLinks: ["GITHUB:https://github.com/alies-dev"]
---

# Laravel Psalm Plugin

Laravel static analysis with built-in security scanning.

The only free tool that combines deep Laravel static analysis with taint-based vulnerability detection that traces user input from request to sink: SQL injection, XSS, shell injection, file traversal, SSRF, open redirects, timing-unsafe secret comparisons, and LLM prompt injection (`laravel/ai` agents).
Everything runs inside your project and your CI. No account, no cloud upload, no code leaves your machine.

```php
$sortBy = $request->input('sort');      // tainted source: user input

User::query()->orderBy($sortBy)->get(); // tainted sink: reaches a column name
```

Real output on a fresh Laravel app, tracing the two lines above from source to sink.

> **Note**
>
> Already using Larastan? psalm-laravel **complements** it with security analysis that PHPStan cannot provide. See [the comparison](#psalm-laravel-or-larastan) below.

## Install

```bash
composer require --dev psalm/plugin-laravel
./vendor/bin/psalm-laravel init
./vendor/bin/psalm-laravel analyze
./vendor/bin/psalm-laravel add github # check every pull request in CI
```
