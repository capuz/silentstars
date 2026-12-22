---
repo: "stepanenko3/laravel-initializer"
name: "laravel-initializer"
description: "A convenient way to initialize your application"
readmeQualityOk: true
url: "https://github.com/stepanenko3/laravel-initializer"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-10-12T12:45:13Z"
lastCommitAt: "2026-12-22T10:37:26Z"
lastReleaseAt: "2025-02-25T15:33:09Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 35
maintainers: ["stepanenko3"]
openGraphImageUrl: "https://opengraph.githubassets.com/240e330691c26ac3af3422e253c7c4b4e3788bc338ddaf1eb66cab84025a1d49/stepanenko3/laravel-initializer"
---

# Laravel Initializer

## Description

Write the steps that install or update your application (artisan commands, shell commands, jobs,
published assets) as one artisan command. Every step is shown with its time and result; a failed step
does not stop the others, and the command fails at the end with the list of errors.

## Requirements

- PHP 8.2+
- Laravel 12 or 13

## Installation

```bash
composer require stepanenko3/laravel-initializer
```

## Usage

Create a command that extends `AbstractInitializeCommand`, and list the steps in `commands()`:
