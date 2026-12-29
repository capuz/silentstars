---
repo: "desarrolla2/Cache"
name: "Cache"
description: "PSR-16 cache library for PHP with over 2 million downloads: APCu, files, Memcached, MongoDB, MySQL and Redis"
readmeQualityOk: true
url: "https://github.com/desarrolla2/Cache"
homepage: "https://packagist.org/packages/desarrolla2/cache"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["apcu", "cache", "memcached", "mongodb", "php", "psr-16", "redis", "simple-cache"]
stars: 134
forks: 36
openIssues: 0
closedIssues: 49
watchers: 7
contributors: 21
recentReleases: 0
createdAt: "2012-09-03T22:31:42Z"
lastCommitAt: "2026-12-29T15:48:08Z"
lastReleaseAt: "2018-11-21T21:41:58Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 31
maintainers: ["desarrolla2"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ea98c58f8d615a86ff5da31108321f350e96d5d0bf36e0da10d8dc74baeca80/desarrolla2/Cache"
---

# Desarrolla2 Cache

A **simple cache** library, implementing the [PSR-16](https://github.com/php-fig/fig-standards/blob/master/accepted/PSR-16-simple-cache.md) standard using **immutable** objects.

It has been downloaded over **2 million times** from [Packagist](https://packagist.org/packages/desarrolla2/cache).

Caching is typically used throughout an application. Immutability ensures that modifying the cache behaviour in one
location doesn't result in unexpected behaviour due to changes in unrelated code.

_Desarolla2 Cache aims to be the most complete, correct and best performing PSR-16 implementation available._

## Installation

```
composer require desarrolla2/cache
```

## Usage

``` php
use Desarrolla2\Cache\Memory as Cache;

$cache = new Cache();

$value = $cache->get('key');

if (!isset($value)) {
    $value = do_something(); 
    $cache->set('key', $value, 3600);
}

echo $value;
```
