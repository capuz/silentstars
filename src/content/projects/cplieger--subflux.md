---
repo: "cplieger/subflux"
name: "subflux"
description: "Get subtitles found, timed and saved next to every video in your Sonarr and Radarr library"
readmeQualityOk: true
url: "https://github.com/cplieger/subflux"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["go", "golang", "radarr", "sonarr", "subtitles", "docker", "self-hosted", "subtitle-sync"]
stars: 20
forks: 1
openIssues: 5
closedIssues: 46
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-22T04:29:44Z"
lastCommitAt: "2026-12-28T07:10:43Z"
lastReleaseAt: "2026-06-03T10:22:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 47
maintainers: ["tribble-trouble[bot]", "cplieger"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6188a422b198d5cc242756a4703ed5446aae0b43006107f0c3d7c9304587223/cplieger/subflux"
---

# subflux

This README may describe changes that are not released yet. For the newest stable release, follow the [README on the `main` branch](https://github.com/cplieger/subflux/blob/main/README.md).

subflux finds, downloads and times subtitles for the shows and movies your media sources list, and saves them next to each video. A media source is an app that manages your library; subflux supports Sonarr and Radarr. It reads the library only through them and does not scan folders on its own.

## ⚠️ Alpha software

subflux is under active development and has not reached version 1.0. Any update can change the config format, the saved state, the API or the behavior. Pin a specific image tag instead of `latest`, and read the release notes before you upgrade.

The `dev` branch is mid-rebuild. Its image serves a placeholder page on port 8374 and `/healthz`, `/readyz` and `/metrics` on port 8375, and does none of the work below until the rebuild lands. Run a released `main` tag.

## What it does

subflux gets subtitles in your languages onto your whole library:
