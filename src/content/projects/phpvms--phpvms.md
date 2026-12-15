---
repo: "phpvms/phpvms"
name: "phpvms"
description: "virtual airline management"
readmeQualityOk: true
url: "https://github.com/phpvms/phpvms"
homepage: "http://www.phpvms.net"
language: "PHP"
languages: ["PHP"]
languagePcts: [79]
topics: ["phpvms", "mysql", "composer", "php", "airline", "virtual-airline"]
stars: 204
forks: 172
openIssues: 15
closedIssues: 1013
watchers: 21
contributors: 53
recentReleases: 0
createdAt: "2017-06-07T23:35:52Z"
lastCommitAt: "2026-12-15T17:01:56Z"
lastReleaseAt: "2025-01-16T02:53:57Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 49
maintainers: ["nabeelio", "arthurpar06"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/93688482/805fe980-7181-11e9-933f-8b9b2e3c49b6"
discussionCount: 5
---

# phpVMS 8 - Build, Fly, Extend

phpVMS is a PHP application to run and simulate an airline. It allowed users to register, view flight schedules that you create, and file flight reports, built on the Laravel framework. The latest documentation, with installation instructions is available on the [phpVMS documentation](https://docs.phpvms.net/) site.

## Installation

A full distribution, with all the composer dependencies, is available at this [GitHub Releases](https://github.com/nabeelio/phpvms/releases) link.

### Requirements

- PHP 8.3+, extensions:
  - cURL
  - JSON
  - fileinfo
  - mbstring
  - openssl
  - pdo
  - tokenizer
  - intl
  - zip

- Database:
  - PostgreSQL 16+
  - MySQL 8.0+
  - MariaDB 10.6+
  - Redis 6.0+ (optional, recommended)

[View more details on requirements](https://docs.phpvms.net/requirements)

## Production Deployment with Docker

The reference production stack is `compose.deploy.yml`. It runs the official phpvms image (built from the repo `Dockerfile`, based on `serversideup/php:8.5-frankenphp`) with Laravel Octane worker mode enabled, plus PostgreSQL and Redis. No separate web-server sidecar is needed — FrankenPHP serves HTTP/HTTPS directly.
