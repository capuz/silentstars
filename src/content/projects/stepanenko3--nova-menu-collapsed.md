---
repo: "stepanenko3/nova-menu-collapsed"
name: "nova-menu-collapsed"
description: "This tool gives you the ability to set the default collapse state for Nova 4.0 menu items."
readmeQualityOk: true
url: "https://github.com/stepanenko3/nova-menu-collapsed"
language: "JavaScript"
languages: ["JavaScript", "PHP"]
languagePcts: [50, 50]
stars: 12
forks: 1
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2022-04-15T20:24:49Z"
lastCommitAt: "2026-12-22T10:37:11Z"
lastReleaseAt: "2023-05-09T20:23:43Z"
status: "thriving"
tags: []
healthScore: 100
undervaluedScore: 40
maintainers: ["stepanenko3"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e06a9c264f51c13bda4163c9a29fadb5e759dda14a7c5520244831ccfeb7932/stepanenko3/nova-menu-collapsed"
---

# Nova Menu Collapsed

This tool gives you the ability to set the default collapse state for collapsable Nova menu sections and groups.

## Requirements

- `php: ^8.1`
- `laravel/nova: ^4.0|^5.0`

## Installation

Install the package in a Laravel Nova project via Composer and edit the configuration file

```bash
# Install the package
composer require stepanenko3/nova-menu-collapsed

# Publish the configuration file and edit it to your preference
php artisan vendor:publish --provider="Stepanenko3\NovaMenuCollapsed\ToolServiceProvider" --tag="config"
```

Register the tool with Nova in the `tools()` method of the `NovaServiceProvider`:

```php
// in app/Providers/NovaServiceProvider.php

public function tools()
{
    return [
        // ...
        new \Stepanenko3\NovaMenuCollapsed\MenuCollapsed,
    ];
}
```

### Setting up

After publishing the configuration file, you have to make some required changes in `config/nova-menu-collapsed.php`:

```php
'collapsed' => true,
```

Only the default changes: once a user opens or closes a section, Nova remembers their choice.
