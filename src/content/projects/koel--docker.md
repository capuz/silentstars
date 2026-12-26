---
repo: "koel/docker"
name: "docker"
description: "A minimal docker image for the koel music streaming server."
readmeQualityOk: true
url: "https://github.com/koel/docker"
homepage: "https://hub.docker.com/r/phanan/koel/"
language: "Shell"
languages: ["Shell", "Dockerfile"]
languagePcts: [53, 29]
topics: ["koel", "docker", "hacktoberfest"]
stars: 287
forks: 66
openIssues: 24
closedIssues: 51
watchers: 4
contributors: 14
recentReleases: 0
createdAt: "2019-03-03T14:15:35Z"
lastCommitAt: "2026-12-26T20:48:40Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 84
undervaluedScore: 27
maintainers: ["phanan", "dependabot[bot]", "Itrimel"]
openGraphImageUrl: "https://opengraph.githubassets.com/f52e5dc833f675f2271cbe4f404f949abcc55d400f255ecf0bcb74ccc9584ec9/koel/docker"
---

koel/docker
===========

A Docker image with only the bare essentials needed to run [Koel]. It includes Apache and a PHP runtime with required extensions.

> **Note**
>
> Instructions on `master` may not match the version you're running.
> For version-specific documentation, switch to the corresponding tag (e.g., [`v8.3.1`](https://github.com/koel/docker/tree/v8.3.1)).

> **Important**
>
> This image does not include a database. A separate database container (MariaDB/MySQL or PostgreSQL) is required.
> Ready-to-use Docker Compose configurations are provided — see [Quick Start](#quick-start).

## Quick Start

[Docker Compose][docker-compose] is the easiest way to get started. Clone this repository, pick a compose file for your preferred database, fill in the passwords and the Reverb keys (see [Background jobs and live updates](#background-jobs-and-live-updates)), and run:
