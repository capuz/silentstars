---
repo: "jchonig/docker-mmonit"
name: "docker-mmonit"
description: "A container to run M/Monit"
readmeQualityOk: true
url: "https://github.com/jchonig/docker-mmonit"
language: "Shell"
languages: ["Shell"]
languagePcts: [84]
stars: 14
forks: 4
openIssues: 4
closedIssues: 22
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2020-05-02T12:11:30Z"
lastCommitAt: "2026-12-16T16:22:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 67
maintainers: ["jchonig", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe2bfedc5b98a92220412c71fa517ce393d839f88752466067d7c35e5f33a11b/jchonig/docker-mmonit"
---

# docker-mmonit

A container running [M/Monit](https://mmonit.com).

Image hosted at: `ghcr.io/jchonig/mmonit`

Tags:

* `latest`: the newest build.
* `4.4.0`: the newest build with that M/Monit version.
* `4.4`: the newest build in that M/Monit series. Pin this to get
  rebuilds and fixes without moving to a new M/Monit series.

The `backup-*` tags are no longer published, and `backup-4.4.0` has
been removed. Backups are now in the main image, so use the version
tags or `latest`.

## Usage

## docker

```sh
docker create \
  --name=mmonit \
  -e PUID=1000 \
  -e PGID=1000 \
  -e TZ=Europe/London \
  -e MMONIT_LICENSE_OWNER="Fred" \
  -e MMONIT_LICENSE_KEY="<M/Monit license key>" \
  --expose 8080 \
  -v </path/to/appdata/config>:/config \
  -v </path/to/backupdir>:/backup \
  --restart unless-stopped \
  --stop-timeout 120 \
  ghcr.io/jchonig/mmonit
```

### docker-compose

Compatible with docker-compose v2 schemas.
