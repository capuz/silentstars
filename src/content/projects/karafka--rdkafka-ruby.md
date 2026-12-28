---
repo: "karafka/rdkafka-ruby"
name: "rdkafka-ruby"
description: "Modern and performant Kafka client library for Ruby based on librdkafka"
readmeQualityOk: true
url: "https://github.com/karafka/rdkafka-ruby"
homepage: "https://karafka.io"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [91]
topics: ["ruby", "kafka", "librdkafka", "apache-kafka", "apache-kafka-consumer", "apache-kafka-producer"]
stars: 400
forks: 123
openIssues: 39
closedIssues: 250
watchers: 8
contributors: 54
recentReleases: 0
createdAt: "2017-08-28T14:53:17Z"
lastCommitAt: "2026-12-28T14:25:58Z"
lastReleaseAt: "2024-07-11T08:47:55Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 96
undervaluedScore: 39
maintainers: ["coipond-coder[bot]", "mensfeld", "coipond-renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c726428229c119fc93ad316ba2d5bf8f15998195eb4e55ac79830ce575886b10/karafka/rdkafka-ruby"
fundingLinks: ["CUSTOM:https://karafka.io/#become-pro"]
---

# Rdkafka

> **Note**
>
> The `rdkafka-ruby` gem was created and developed by [AppSignal](https://www.appsignal.com/). Their impactful contributions have significantly shaped the Ruby Kafka and Karafka ecosystems. For robust monitoring, we highly recommend AppSignal.

---

The `rdkafka` gem is a modern Kafka client library for Ruby based on
[librdkafka](https://github.com/confluentinc/librdkafka/).
It wraps the production-ready C client using the [ffi](https://github.com/ffi/ffi)
gem and targets Kafka 1.0+ and Ruby versions under security or
active maintenance. We remove a Ruby version from our CI builds when they 
become EOL.

`rdkafka` was written because of the need for a reliable Ruby client for Kafka that supports modern Kafka at [AppSignal](https://appsignal.com). AppSignal runs it in production on very high-traffic systems.

The most essential pieces of a Kafka client are implemented, and we aim to provide all relevant consumer, producer, and admin APIs.
