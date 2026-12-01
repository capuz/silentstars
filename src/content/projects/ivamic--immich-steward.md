---
repo: "Ivamic/immich-steward"
name: "immich-steward"
description: "Self-hosted companion for Immich that finds where photos without GPS were taken. Suggestions from photos taken close in time and from a local GeoCLIP model are shown on one map — nothing is written to Immich until you confirm."
readmeQualityOk: true
url: "https://github.com/Ivamic/immich-steward"
homepage: "https://ivamic.github.io"
language: "Python"
languages: ["Python", "Svelte"]
languagePcts: [59, 27]
topics: ["geoclip", "geolocation", "geotagging", "gps", "image-geolocation", "immich", "immich-tools", "photo-geolocation", "photo-management", "self-hosted"]
stars: 33
forks: 0
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-17T08:04:50Z"
lastCommitAt: "2026-12-01T08:58:18Z"
lastReleaseAt: "2026-10-23T21:59:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 49
maintainers: ["Ivamic"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1423095884/2fecf3e5-1fa2-4c37-9f9a-bd1998a1b641"
fundingLinks: ["CUSTOM:https://ivamic.github.io/#support"]
discussionCount: 2
---

Put your photos without GPS back on the map — several independent clues, one map, your pick.

> **Important**
>
> **Updating to 0.6 from 0.5 or older: one manual step, once.**
>
> **Why.** Up to 0.5, `compose.yaml` named the exact version of the app, so every update
> also needed `git pull`. From 0.6 on, `compose.yaml` follows the major version and reads all
> settings from `.env`: it stays the same, and every later update is just `docker compose pull`
> and `docker compose up -d`.
>
> **How.** In the folder of the app; your `.env` and your data stay as they are.
>
> Without the worker:
>
> ```sh
> curl -L -o compose.yaml https://github.com/Ivamic/immich-steward/releases/latest/download/compose.yaml
> docker compose pull
> docker compose up -d
> ```
>
> With the worker on the server:
>
> ```sh
> curl -L -o compose.yaml https://github.com/Ivamic/immich-steward/releases/latest/download/compose.yaml
> docker compose --profile worker pull
> docker compose --profile worker up -d
> ```
>
> If `.env` has a line `STEWARD_VERSION=…`, remove it first: it would keep the old version. [Details](https://github.com/Ivamic/immich-steward/blob/HEAD/docs/updating.md#coming-from-05-or-older).
