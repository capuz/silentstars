---
repo: "GUI/postgis-docker"
name: "postgis-docker"
description: "Automated and up-to-date Docker images for all supported versions of PostgreSQL, PostGIS, and pgRouting."
readmeQualityOk: true
url: "https://github.com/GUI/postgis-docker"
homepage: "https://hub.docker.com/r/nickblah/postgis"
language: "Shell"
languages: ["Shell"]
languagePcts: [71]
stars: 27
forks: 3
openIssues: 0
closedIssues: 2
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2019-11-11T04:49:48Z"
lastCommitAt: "2026-12-12T18:54:15Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 90
undervaluedScore: 42
maintainers: ["GUI"]
openGraphImageUrl: "https://opengraph.githubassets.com/f619ef556fc38014dbd50108b75c68167e28837b9fa7100df7fba88c7600808e/GUI/postgis-docker"
---

# postgis-docker

Automated and up-to-date Docker images for all supported versions of PostgreSQL, PostGIS, and pgRouting.

Images are based upon the [official Postgres images](https://hub.docker.com/_/postgres) but with PostGIS and optionally pgRouting included. New versions of PostgreSQL, PostGIS, and pgRouting should automatically be detected and trigger new docker images to built, tagged, and pushed by a daily [GitHub Actions workflow](https://github.com/GUI/postgis-docker/blob/main/.github/workflows/main.yml).

## Container Registries

Images are available from either Docker Hub or GitHub Container Registery:

- [docker.io/nickblah/postgis](https://hub.docker.com/r/nickblah/postgis)
- [docker.io/nickblah/pgrouting](https://hub.docker.com/r/nickblah/pgrouting)
- [ghcr.io/gui/postgis](https://github.com/users/GUI/packages/container/package/postgis)
- [ghcr.io/gui/pgrouting](https://github.com/users/GUI/packages/container/package/pgrouting)
