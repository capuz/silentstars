---
repo: "wearerequired/composer-deployer"
name: "composer-deployer"
description: "🚀 Composer plugin to create a deployer config (deploy.php) with custom deployment tasks."
readmeQualityOk: true
url: "https://github.com/wearerequired/composer-deployer"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["composer-plugin", "deployer"]
stars: 5
forks: 2
openIssues: 2
closedIssues: 9
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2020-09-22T16:41:20Z"
lastCommitAt: "2026-12-08T13:47:06Z"
lastReleaseAt: "2022-07-28T12:43:53Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 79
undervaluedScore: 55
maintainers: ["ocean90", "dependabot[bot]", "derpaschi"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/297711167/14123100-0593-11eb-9be6-694e2efb92f7"
---

# composer-deployer

A plugin for Composer to create the Deployer configuration file (deploy.php).

## Installation

Via Composer

```
composer require wearerequired/composer-deployer
```

## Features

* Supports Deployer v8.
* Creates `deploy.php` in project root directory.
* Defines a `deploy` task to deploy a project.
* Installs and updates WordPress translations via WP-CLI if `wp_languages` option is set.
* Clears OPcache via WP-CLI (requires [WP-CLI Clear OPcache](https://github.com/wearerequired/wp-cli-clear-opcache)). Can be disabled via `wp_clear_opcache` option.
* Runs WordPress database routine if `wordpress` option is set.
* Runs custom commands via `post_rollout_commands` option before the deployment is finished.
* Provides a [reusable workflow for GitHub](https://github.com/wearerequired/composer-deployer/blob/HEAD/.github/workflows/deploy.yml) for deployment.

## Configuration

Next to `deploy.php` you should create a `deploy.yml` file in the project root directory. For the supported syntax see [Deployer's documentation](https://deployer.org/docs/8.x/yaml) or the following example:
