---
repo: "stepanenko3/nova-logs-tool"
name: "nova-logs-tool"
description: "A Laravel Nova tool to manage and keep track of each one of your logs files."
readmeQualityOk: true
url: "https://github.com/stepanenko3/nova-logs-tool"
language: "Vue"
languages: ["Vue"]
languagePcts: [73]
stars: 27
forks: 17
openIssues: 3
closedIssues: 18
watchers: 4
contributors: 11
recentReleases: 0
createdAt: "2022-04-13T12:43:40Z"
lastCommitAt: "2026-12-22T12:55:44Z"
lastReleaseAt: "2022-04-25T20:13:55Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 97
undervaluedScore: 39
maintainers: ["stepanenko3"]
openGraphImageUrl: "https://opengraph.githubassets.com/67d22f1e1694a0dd6a293c6922458add9903d44ce1fb1722c2470199fb528266/stepanenko3/nova-logs-tool"
---

# Nova tool to view logs

## Description

A Laravel Nova tool to manage and keep track of each one of your logs files.

## Features

- 📂 View all the Laravel logs in your storage/logs directory,
- 📂 Logs from nested directories,
- 🔍 Search the logs,
- 🎚 Filter by log level (error, info, debug, etc.),
- 💾 Download & delete log files from the UI,
- ✅ Horizon log support,
- ⌚️ Polling logs,
- ⚫️ Dark mode,
- 📱 Responsive,
- 🕔 Show loading time and memory

## Requirements

- `php: ^8.2`
- `laravel/framework: ^12.0|^13.0`
- `laravel/nova: ^5.0`

## Installation

You can install the package in to a Laravel app that uses [Nova](https://nova.laravel.com) via composer:

```bash
composer require stepanenko3/nova-logs-tool
```

Next up, you must register the tool with Nova. This is typically done in the `tools` method of the `NovaServiceProvider`.

```php
// in app/Providers/NovaServiceProvder.php

// ...

public function tools()
{
    return [
        // ...
        new \Stepanenko3\LogsTool\LogsTool(),
    ];
}
```

Publish the package configuration file.

```bash
php artisan vendor:publish --provider="Stepanenko3\LogsTool\LogsToolServiceProvider"
```
