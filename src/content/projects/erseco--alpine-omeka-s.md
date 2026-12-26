---
repo: "erseco/alpine-omeka-s"
name: "alpine-omeka-s"
description: "Omeka S docker image based on Alpine Linux"
readmeQualityOk: true
url: "https://github.com/erseco/alpine-omeka-s"
homepage: "https://hub.docker.com/r/erseco/alpine-omeka-s"
language: "Shell"
languages: ["Shell", "PHP"]
languagePcts: [62, 27]
topics: ["alpine", "docker", "lightweight", "nginx", "omeka-s", "php8"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 7
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2025-08-06T21:16:17Z"
lastCommitAt: "2026-12-26T20:45:52Z"
lastReleaseAt: "2026-12-19T04:13:34Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 90
maintainers: ["erseco", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0333656aa0f64cecedba3fdeb62cff52c339de791beb4a5f3264435dbab32cb/erseco/alpine-omeka-s"
---

# Omeka S on Alpine Linux

A lightweight and secure Omeka S setup for Docker, built on Alpine Linux. This image is optimized for performance and size, making it an ideal choice for development and production environments.

Repository: https://github.com/erseco/alpine-omeka-s

## Key Features

- **Lightweight:** Built on the `erseco/alpine-php-webserver` base image for a minimal footprint (+/- 70MB).
- **Performant:** Uses PHP-FPM with an `ondemand` process manager to optimize resource usage.
- **Secure:** Services run under a non-privileged user (`nobody`). Logs are directed to the container's STDOUT.
- **Multi-Arch Support:** `amd64`, `arm/v6`, `arm/v7`, `arm64`, `ppc64le`, `s390x`.
- **Configurable:** Easily configure the container using environment variables.
- **Extensible:** Automatically install themes and modules on startup.
- **SQLite (experimental):** Run Omeka S in a single container, without a database service, for development, demos and CI.
- **Simple & Transparent:** Follows the KISS principle for easy understanding and customization.

## Usage

Here is a minimal `docker-compose.yml` example to get you started:
