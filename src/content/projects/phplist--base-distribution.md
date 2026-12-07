---
repo: "phpList/base-distribution"
name: "base-distribution"
description: "This Composer package is the basis for a new phpList installation."
readmeQualityOk: true
url: "https://github.com/phpList/base-distribution"
homepage: "https://www.phplist.com/"
language: "PHP"
languages: ["PHP", "Dockerfile"]
languagePcts: [63, 27]
stars: 14
forks: 10
openIssues: 0
closedIssues: 15
watchers: 5
contributors: 9
recentReleases: 0
createdAt: "2017-05-24T10:46:34Z"
lastCommitAt: "2026-12-07T14:00:44Z"
lastReleaseAt: "2018-03-28T16:00:44Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 100
undervaluedScore: 48
maintainers: ["TatevikGr"]
openGraphImageUrl: "https://opengraph.githubassets.com/6cd988cfeb2d90bda1c62746e5c84b7fc9cc8b28afd930aad50d735b4142d5c9/phpList/base-distribution"
---

# phpList 4 base distribution

## About phpList

phpList is an open source newsletter manager. This project is a rewrite of the
[original phpList](https://github.com/phpList/phplist3).

## About this package

This module is the basis for a phpList 4 installation. It will pull in the
`phplist/core` module (the phpList 4 core) and by default also the
`phplist/rest-api` module (the new REST API package). The rest-api dependency
is optional.

This package is intended to be cloned and then modified. It is not intended to
be updated via Composer after the initial install (although updating the
dependencies via composer update is fine).

This (i.e., the downloaded package) is also the place where configuration files
will be stored (or symlinked to).

## Installation

1. Download and install [composer](https://getcomposer.org/download/).
2. Run `composer create-project -s dev --no-dev phplist/base-distribution your-project`
   (use any name you like for the `your-project` directory).
3. Switch to the `your-project` directory.
