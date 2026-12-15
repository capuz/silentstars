---
repo: "presprog/kirby-skeleton-plugin"
name: "kirby-skeleton-plugin"
description: "A little template to boost our plugin development for Kirby CMS"
readmeQualityOk: true
url: "https://github.com/presprog/kirby-skeleton-plugin"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["kirby", "kirby-cms", "kirby-cms-boilerplate", "kirby-plugin", "kirby-plugins"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-03-12T08:19:24Z"
lastCommitAt: "2026-12-15T15:06:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 43
maintainers: ["bezin"]
openGraphImageUrl: "https://opengraph.githubassets.com/f07bf1d514f0b44d3fbb6c29d0c1c880827cd96b4f75ab3cb9d4bc03e39ddf34/presprog/kirby-skeleton-plugin"
---

# Kirby Skeleton Plugin

A minimal starting point for plugins that support Kirby 5 and 6. The starter registers an empty plugin with Kirby and autoloads PHP classes via Composer.

## Prerequisites

The runtime minimums are Kirby 5 and PHP 8.4. For local development with Kirby 5, use PHP 8.4.1 or newer on the 8.4 or 8.5 series, Composer 2 and CPX 2.1.0. PHPUnit 13.5.2 requires at least PHP 8.4.1.

Install CPX once and add the directory from `composer global config bin-dir --absolute` to your `PATH`.

```sh
composer global require cpx/cpx:2.1.0
```

## Create a plugin

Use [this GitHub template](https://github.com/presprog/kirby-skeleton-plugin/generate) and clone your new repository. For example, `presprog/kirby-reading-time-plugin` would use `presprog/reading-time` as its Kirby ID, `reading-time` as its installer directory and `PresProg\ReadingTime\ReadingTime` as its starter class.
