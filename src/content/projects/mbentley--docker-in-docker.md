---
repo: "mbentley/docker-in-docker"
name: "docker-in-docker"
description: "Run one or many Docker daemons inside Docker as containers"
readmeQualityOk: true
url: "https://github.com/mbentley/docker-in-docker"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 35
forks: 10
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2017-06-14T21:27:19Z"
lastCommitAt: "2026-12-20T14:55:59Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 92
undervaluedScore: 33
maintainers: ["mbentley"]
openGraphImageUrl: "https://opengraph.githubassets.com/3df6fc32941765c07e9ae6eb35df06588f7a91e9b8fbfc894b0c4829cf76e5d4/mbentley/docker-in-docker"
---

# mbentley/docker-in-docker

## Table of Contents

* [Image Tags](#image-tags)
* [Build images (optional)](#build-images-optional)
* [Prerequisites](#prerequisites)
* [Single engine](#single-engine)
* [Swarm mode cluster](#swarm-mode-cluster)

## Image Tags

For a complete list of published images, see the [list of tags on Docker Hub](https://hub.docker.com/r/mbentley/docker-in-docker/tags/).  For each major release, the specific Docker Enterprise bugfix versions are also available and can be found via Docker Hub.

* `ce`, `latest` ([Dockerfile.ce](https://github.com/mbentley/docker-in-docker/blob/HEAD/Dockerfile.ce))

### No Longer Actively Built

> **Note**
>
> The versions with systemd are still available on Docker Hub but are no longer being updated. Their Dockerfiles have been removed from this repo but are still in the git history.

* `ce-systemd`
* `ce-systemd-ssh`

## Build images (optional)

The images are published to Docker Hub so you do not need to build them unless you want to.

* Docker CE (stable)
