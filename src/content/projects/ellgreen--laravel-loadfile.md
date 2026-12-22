---
repo: "ellgreen/laravel-loadfile"
name: "laravel-loadfile"
description: "MySQL Load Data Infile Support For Laravel"
readmeQualityOk: true
url: "https://github.com/ellgreen/laravel-loadfile"
language: "PHP"
languages: ["PHP"]
languagePcts: [99]
topics: ["mysql", "database", "laravel", "loaddata", "infile", "load-data-infile", "load", "csv", "tsv", "php"]
stars: 81
forks: 9
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2021-05-03T15:57:29Z"
lastCommitAt: "2026-12-22T20:13:02Z"
lastReleaseAt: "2023-02-28T12:53:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 30
maintainers: ["claude", "ellgreen"]
openGraphImageUrl: "https://opengraph.githubassets.com/c307181b1720b47278f4512e5ca7692b4943f2b27ce2a9966752af94fda52f39/ellgreen/laravel-loadfile"
---

# Laravel Load File 💽

A package to help with loading files into MySQL tables.

This uses MySQL's LOAD DATA statement to load text files quickly into your database.

This is usually **20 times** faster than using INSERT statements according to:
https://dev.mysql.com/doc/refman/8.0/en/insert-optimization.html

### Options

This library currently can handle any of the options in a normal
LOAD DATA statement except for the partitioned table support. This will
be included in a future release of laravel-loadfile.

**Further information on the following options that can be passed to the
load file builder can be found here:**

https://dev.mysql.com/doc/refman/8.0/en/load-data.html

## Installation

**Requires >= PHP 8.2 and >= Laravel 12**

*Older versions of Laravel and PHP are supported through previous releases of this library*

| Package | PHP    | Laravel |
|---------|--------|---------|
| 4.1     | 8.2+ (8.3+ for Laravel 13) | 12, 13 |
| 4.0     | 8.2+   | 12      |
| 3.1     | 8.1+   | 9, 10, 11 |
| 3.0     | 8.1+   | 9, 10   |
| 2.0     | 8.0+   | 8, 9    |
| 1.2     | 7.4, 8.x | 6, 7, 8 |

```bash
composer require ellgreen/laravel-loadfile
```
