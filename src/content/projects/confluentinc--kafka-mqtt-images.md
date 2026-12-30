---
repo: "confluentinc/kafka-mqtt-images"
name: "kafka-mqtt-images"
description: "Confluent Docker images for Kafka MQTT"
readmeQualityOk: true
url: "https://github.com/confluentinc/kafka-mqtt-images"
language: "Shell"
languages: ["Shell"]
languagePcts: [83]
stars: 7
forks: 13
openIssues: 1
closedIssues: 0
watchers: 151
contributors: 803
recentReleases: 0
createdAt: "2019-08-29T17:14:27Z"
lastCommitAt: "2026-12-30T11:09:54Z"
status: "watched"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 79
undervaluedScore: 43
maintainers: ["semaphore-agent-production[bot]"]
openGraphImageUrl: "https://avatars.githubusercontent.com/u/9439498?s=400&v=4"
---

# Docker images for Kafka MQTT

This repo provides build files for [MQTT](https://www.confluent.io/confluent-mqtt-proxy) Docker images.

## Properties

Properties are inherited from a top-level POM. Properties may be overridden on the command line (`-Ddocker.registry=testing.example.com:8080/`), or in a subproject's POM.

- *docker.skip-build*: (Optional) Set to `false` to include Docker images as part of build. Default is 'false'.
- *docker.skip-test*: (Optional) Set to `false` to include Docker image integration tests as part of the build. Requires Python 2.7, `tox`. Default is 'true'.
- *docker.registry*: (Optional) Specify a registry other than `placeholder/`. Used as `DOCKER_REGISTRY` during `docker build` and testing. Trailing `/` is required. Defaults to `placeholder/`.
- *docker.tag*: (Optional) Tag for built images. Used as `DOCKER_TAG` during `docker build` and testing. Defaults to the value of `project.version`.
- *docker.upstream-registry*: (Optional) Registry to pull base images from. Trailing `/` is required. Used as `DOCKER_UPSTREAM_REGISTRY` during `docker build`. Defaults to the value of `docker.registry`.
