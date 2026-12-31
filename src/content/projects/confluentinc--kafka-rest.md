---
repo: "confluentinc/kafka-rest"
name: "kafka-rest"
description: "Confluent REST Proxy for Kafka"
readmeQualityOk: true
url: "https://github.com/confluentinc/kafka-rest"
homepage: "https://docs.confluent.io/current/kafka-rest/docs/index.html"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["confluent", "kafka-rest-proxy", "kafka", "schema-registry", "rest-api"]
stars: 165
forks: 658
openIssues: 239
closedIssues: 231
watchers: 173
contributors: 860
recentReleases: 0
createdAt: "2014-11-19T17:34:24Z"
lastCommitAt: "2026-12-30T11:09:07Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 89
undervaluedScore: 43
maintainers: ["semaphore-agent-production[bot]"]
openGraphImageUrl: "https://avatars.githubusercontent.com/u/9439498?s=400&v=4"
---

# Kafka REST Proxy

The Kafka REST Proxy provides a RESTful interface to a Kafka cluster. It makes it easy to produce and consume data, view the state of the cluster, and perform administrative actions without using the native Kafka protocol or clients. Examples of use cases include reporting data to Kafka from any front-end app built in any language, ingesting data into a stream processing framework that doesn't yet support Kafka, and scripting administrative actions.

## Installation

You can download prebuilt versions of the Kafka REST Proxy as part of the [Confluent Platform](https://www.confluent.io/product/confluent-platform/). 

You can read our full [installation instructions](http://docs.confluent.io/current/installation.html#installation) and the complete [documentation](http://docs.confluent.io/current/kafka-rest/docs/).

To install from source, follow the instructions in the Development section below.

## Deployment

The Kafka REST Proxy includes a built-in Jetty server and can be deployed after being configured to connect to an existing Kafka cluster.
