---
repo: "michelin/kafkactl"
name: "kafkactl"
description: "Command-line interface for Ns4Kafka."
readmeQualityOk: true
url: "https://github.com/michelin/kafkactl"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["graalvm-native-image", "kafka", "ns4kafka", "cli", "gitops", "namespace"]
stars: 17
forks: 7
openIssues: 4
closedIssues: 18
watchers: 5
contributors: 11
recentReleases: 0
createdAt: "2022-11-10T15:45:21Z"
lastCommitAt: "2026-12-15T10:04:23Z"
lastReleaseAt: "2024-12-03T13:06:13Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 66
maintainers: ["dependabot[bot]", "loicgreffier", "AfrinKhan02"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/564382700/e5c6b97d-639b-4158-8e41-46b4abab940a"
---

# Kafkactl

[Download](#download) • [Configuration](#configuration) • [Ns4Kafka](https://github.com/michelin/ns4kafka)

Command-line interface for Ns4Kafka.

Kafkactl enables the deployment of Kafka resources to Ns4Kafka using YAML descriptors.

## Table of Contents

* [Download](#download)
* [Configuration](#configuration)
  * [Contexts](#contexts)
    * [On-the-Fly Context Switching](#on-the-fly-context-switching)
  * [Authentication](#authentication)
  * [HTTP Client](#http-client)
    * [Timeout](#timeout)
    * [Retry](#retry)
* [Usage](#usage)
    * [Api Resources](#api-resources)
    * [Apply](#apply)
    * [Auth](#auth)
        * [Info](#info)
        * [Renew](#renew)
    * [Completion](#completion)
    * [Config](#config)
        * [Current Context](#current-context)
        * [Get Contexts](#get-contexts)
        * [Use Context](#use-context)
    * [Connect Cluster](#connect-cluster)
        * [Vault](#vault)
    * [Connector](#connector)
        * [List Offsets](#list-offsets)
        * [Reset Offsets](#reset-offsets)
    * [Delete Records](#delete-records)
    * [Delete](#delete)
    * [Diff](#diff)
    * [Get](#get)
    * [Group](#group)
        * [Delete](#delete-1)…
