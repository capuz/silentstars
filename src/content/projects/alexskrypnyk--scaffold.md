---
repo: "AlexSkrypnyk/scaffold"
name: "scaffold"
description: "🪜 Generic project scaffold template"
readmeQualityOk: true
url: "https://github.com/AlexSkrypnyk/scaffold"
homepage: "https://getscaffold.dev"
language: "Shell"
languages: ["Shell", "PHP"]
languagePcts: [47, 23]
topics: ["actions", "ci", "composer", "github", "nodejs", "scaffold", "kick-start", "starter-kit", "php", "phpunit"]
stars: 11
forks: 3
openIssues: 3
closedIssues: 178
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2023-03-20T22:03:05Z"
lastCommitAt: "2026-12-26T23:41:22Z"
lastReleaseAt: "2023-09-20T10:37:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 80
maintainers: ["AlexSkrypnyk", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/616688338/3201c856-49be-4532-a288-b3344a4c1b76"
---

📘 [Documentation](https://getscaffold.dev) | 🚧 [Unreleased documentation](https://scaffold-docs.netlify.app)

Scaffold is a project template for Shell, PHP, NodeJS and Docker projects. The template ships working example code with tests, linters and GitHub Actions workflows. You run `install.sh` to name your project and keep only the stacks and features you pick.

## Features

The template holds every feature, and `install.sh` removes the ones you don't select:

- **Shell**
  - [Single-file script](https://github.com/AlexSkrypnyk/scaffold/blob/HEAD/shell-command.sh) with [BATS tests](https://github.com/AlexSkrypnyk/scaffold/blob/HEAD/tests/bats) and coverage
  - CI workflows to [lint and test](https://github.com/AlexSkrypnyk/scaffold/blob/HEAD/.github/workflows/test-shell.yml) with coverage and to [publish](https://github.com/AlexSkrypnyk/scaffold/blob/HEAD/.github/workflows/release-shell.yml) a release
- **PHP**
  - [`composer.json`](https://github.com/AlexSkrypnyk/scaffold/blob/HEAD/composer.json)
  - [Symfony Console command app](https://github.com/AlexSkrypnyk/scaffold/blob/HEAD/bin/php-command) with…
