---
repo: "sabre-io/cache"
name: "cache"
description: ":handbag: Simple cache abstraction layer implementing PSR-16"
readmeQualityOk: true
url: "https://github.com/sabre-io/cache"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 55
forks: 12
openIssues: 4
closedIssues: 7
watchers: 10
contributors: 15
recentReleases: 0
createdAt: "2017-01-02T23:29:22Z"
lastCommitAt: "2027-01-01T11:44:02Z"
lastReleaseAt: "2026-04-27T12:54:25Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 82
undervaluedScore: 33
maintainers: ["phil-davis", "dependabot[bot]", "Augus1217"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd5edd3d4b6e1d082f7fb78dd8fc4a7cd18a44cb8104f26af4b34ee0fe4f9cb7/sabre-io/cache"
---

sabre/cache
===========

This repository is a simple abstraction layer for key-value caches. It
implements [PSR-16][5].

If you need a super-simple way to support PSR-16, sabre/cache helps you get
started. It's as hands-off as possible.

It also comes with a test-suite that can be used by other PSR-16
implementations.

Installation
------------

Make sure you have [composer][1] installed, and then run:

    composer require sabre/cache

Usage
-----

Read [PSR-16][5] for the API. We follow it to the letter.

### In-memory cache

This is useful as a test-double for long-running processes. The `Memory` cache
only lasts as long as the object does.

```php
$cache = new \Sabre\Cache\Memory();
```

### APCu cache

This object uses the [APCu][6] api for caching. It's a fast memory cache that's
shared by multiple PHP processes.

```php
$cache = new \Sabre\Cache\Apcu();
```

### Memcached cache

This object uses the [Memcached][6] extension for caching.

```php
$memcached = new \Memcached();
$memcached->addServer('127.0.0.1', 11211);
$cache = new \Sabre\Cache\Memcached($memcached);
```
