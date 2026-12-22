---
repo: "stepanenko3/nova-command-runner"
name: "nova-command-runner"
description: "This Laravel Nova tool lets you run artisan and bash commands directly from Nova 4 or higher."
readmeQualityOk: true
url: "https://github.com/stepanenko3/nova-command-runner"
language: "PHP"
languages: ["PHP", "Vue"]
languagePcts: [59, 39]
stars: 36
forks: 24
openIssues: 6
closedIssues: 14
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2022-04-12T11:58:07Z"
lastCommitAt: "2026-12-22T10:36:59Z"
lastReleaseAt: "2022-05-10T15:07:33Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 88
undervaluedScore: 42
maintainers: ["stepanenko3", "pawell67"]
openGraphImageUrl: "https://opengraph.githubassets.com/bcf718def4a580387692fe92d1d802d10139ad9f81126e63af0998eaeb7027d7/stepanenko3/nova-command-runner"
---

# Laravel Nova tool for running Artisan & Shell commands

## Description

This [Nova](https://nova.laravel.com) tool lets you run artisan and bash commands directly from nova.

> This is an extended version of the original package [Nova Command Runner](https://github.com/guratr/nova-command-runner) by [guratr](https://github.com/guratr)

## Requirements

- `php: ^8.1`
- `laravel/nova: ^4.0|^5.0`

## Features

- ⌨️ Run predefined artisan and shell commands
- 📝 Run custom artisan and shell commands
- 📄 Use variables while running commands
- 🙋‍♂️ Prompt the user to specify optional flags while running commands
- 📄 Use predefined values for variables using a select box or prompt the user to enter a value for the variable.
- 📖 Keep track of command run history
- 💾 No database changes required. Everything is managed from a single config file.
- 🕔 Queue long running commands
- ✅ Support command progressbar
- 📱 Responsive
- 🕶 Dark mode

## Installation

You can install the nova tool in to a Laravel app that uses [Nova](https://nova.laravel.com) via composer:

```bash
composer require stepanenko3/nova-command-runner
```
