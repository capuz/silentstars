---
repo: "irving-frias/drupal-watcher"
name: "drupal-watcher"
description: "This script monitors specified directories for file changes and clears the Drupal cache using Drush whenever a file is modified."
readmeQualityOk: true
url: "https://github.com/irving-frias/drupal-watcher"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["automation", "drupal", "drupal-project", "drush", "macosx", "shell-script", "watchdog"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2024-02-08T17:22:24Z"
lastCommitAt: "2026-12-18T22:22:01Z"
lastReleaseAt: "2026-06-24T19:35:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 47
maintainers: ["irving-frias"]
openGraphImageUrl: "https://opengraph.githubassets.com/a036f1ba2bee6f1ca18585007dcd508355209b5c7008131a15d351a08b1f2957/irving-frias/drupal-watcher"
---

# Drupal Watcher

File watcher for Drupal development. Monitors custom modules and themes and auto-runs `drush` cache clears whenever a file changes. Works with DDEV, Lando, and any local environment.

## Requirements

- **PHP 8.1+** (for Composer-based install)
- **Drush** installed in your Drupal project (or available through DDEV/Lando)
- **Drupal 7 through 12** are supported; versions, drush binaries, and cache commands are detected/adapted automatically

> Go is **not required**. The binary is auto-downloaded during `composer install`.

> **Development tool only.** Install with `--dev` to exclude from production deployments via `composer install --no-dev`.

## Installation

```bash
composer require --dev irving-frias/drupal-watcher
vendor/bin/drupal-watcher help
```

On first run, the PHP launcher downloads the correct binary for your OS/architecture from GitHub Releases. No compilation needed.

> If `vendor/bin/drupal-watcher` doesn't exist (e.g.
