---
repo: "stepanenko3/nova-settings"
name: "nova-settings"
description: "This Laravel Nova settings tool based on env, using nativ nova fields and resources"
readmeQualityOk: true
url: "https://github.com/stepanenko3/nova-settings"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 33
forks: 5
openIssues: 5
closedIssues: 10
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2022-05-08T21:07:06Z"
lastCommitAt: "2026-12-22T10:37:18Z"
lastReleaseAt: "2024-03-26T14:44:34Z"
status: "thriving"
tags: []
healthScore: 93
undervaluedScore: 29
maintainers: ["stepanenko3"]
openGraphImageUrl: "https://opengraph.githubassets.com/707a7f28150df1586fe64cab7a48f26188bd24ab9b66205f3d72cf6893470866/stepanenko3/nova-settings"
---

# Nova Settings

## Description

This Laravel Nova settings tool based on env, using nativ nova fields and resources

## Features

- Using native Nova resources
- Fully responsive
- Dark mode support
- Support all packages. Like nova-tabs, activity-log, etc.
- Different settings depending on the current Env
- Separation of settings into different classes
- Customizable model and resource

## Requirements

- `php: ^8.2`
- `laravel/framework: ^12.0|^13.0`
- `laravel/nova: ^5.0`
- `spatie/laravel-activitylog: ^4.12|^5.0` (changes are logged; publish and run its migration)

## Installation

```bash
# Install the package
composer require stepanenko3/nova-settings
```

Publish the config file:

``` bash
php artisan vendor:publish --provider="Stepanenko3\NovaSettings\ToolServiceProvider" --tag="config"
```

Publish the migration file:

``` bash
php artisan vendor:publish --provider="Stepanenko3\NovaSettings\ToolServiceProvider" --tag="migrations"
```

And run `php artisan migrate`

Next up, you must register the tool with Nova. This is typically done in the `tools` method of the `NovaServiceProvider`.
