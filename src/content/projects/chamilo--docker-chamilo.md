---
repo: "chamilo/docker-chamilo"
name: "docker-chamilo"
description: "Official Docker container for Chamilo LMS"
readmeQualityOk: true
url: "https://github.com/chamilo/docker-chamilo"
language: "Shell"
languages: ["Shell", "Dockerfile"]
languagePcts: [72, 28]
stars: 16
forks: 16
openIssues: 4
closedIssues: 6
watchers: 8
contributors: 7
recentReleases: 0
createdAt: "2015-07-27T18:01:30Z"
lastCommitAt: "2026-12-22T20:15:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 90
undervaluedScore: 70
maintainers: ["jwarnier", "ywarnier"]
openGraphImageUrl: "https://opengraph.githubassets.com/52e73239e5079b5a9f7fde5d72403ffde4327524a33e1a6adba93493d2437437/chamilo/docker-chamilo"
---

# docker-chamilo

Single-container Docker image for the [Chamilo LMS](https://www.chamilo.org).

This image bundles **PHP-FPM** (8.3 by default) and **nginx** in one container and serves the
LMS over HTTP on port **80** (nginx → PHP-FPM on `127.0.0.1:9000`).

## How it works

The repo is **docker-only**: the LMS source is *not* vendored here. At build
time the `Dockerfile` downloads the LMS at a **pinned ref** of
[`chamilo/chamilo-lms`](https://github.com/chamilo/chamilo-lms) (a tag or a
full commit SHA, set by the `CHAMILO_LMS_REF` build arg), builds its
front-end assets (yarn + webpack Encore, in a separate Node build stage) and
installs its Composer dependencies. The image is therefore fully
reproducible, and this repo stays small.

The container runs two processes:

| Process | Listens on      | Role |
|---------|----------------|------|
| PHP-FPM | `127.0.0.1:9000` | runs the Symfony front controller |
| nginx   | `0.0.0.0:80`     | serves static files + proxies `.php` to FPM |
