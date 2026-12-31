---
repo: "confluentinc/control-center-images"
name: "control-center-images"
description: "Docker images for enterprise control center images"
readmeQualityOk: true
url: "https://github.com/confluentinc/control-center-images"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [77, 23]
stars: 19
forks: 12
openIssues: 6
closedIssues: 0
watchers: 212
contributors: 807
recentReleases: 0
createdAt: "2019-08-13T16:15:51Z"
lastCommitAt: "2026-12-30T11:07:12Z"
status: "watched"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 78
undervaluedScore: 37
maintainers: ["semaphore-agent-production[bot]"]
openGraphImageUrl: "https://avatars.githubusercontent.com/u/9439498?s=400&v=4"
---

# Docker images for Control Center

This repo provides build files for [Control Center](https://www.confluent.io/confluent-control-center/) Docker images.

## Properties

Properties are inherited from a top-level POM. Properties may be overridden on the command line (`-Ddocker.registry=testing.example.com:8080/`), or in a subproject's POM.

- *docker.skip-build*: (Optional) Set to `false` to include Docker images as part of build. Default is 'false'.
- *docker.skip-test*: (Optional) Set to `false` to include Docker image integration tests as part of the build. Requires Python 2.7, `tox`. Default is 'true'.
- *docker.registry*: (Optional) Specify a registry other than `placeholder/`. Used as `DOCKER_REGISTRY` during `docker build` and testing. Trailing `/` is required. Defaults to `placeholder/`.
- *docker.tag*: (Optional) Tag for built images. Used as `DOCKER_TAG` during `docker build` and testing. Defaults to the value of `project.version`.
- *docker.upstream-registry*: (Optional) Registry to pull base images from. Trailing `/` is required. Used as `DOCKER_UPSTREAM_REGISTRY` during `docker build`. Defaults to the value of `docker.registry`.
