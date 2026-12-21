---
repo: "crazy-goat/rabbit-stream"
name: "rabbit-stream"
description: "Pure PHP client for RabbitMQ Streams Protocol (port 5552) — zero dependencies, full protocol support, super streams, publish/subscribe API"
readmeQualityOk: true
url: "https://github.com/crazy-goat/rabbit-stream"
language: "PHP"
languages: ["PHP"]
languagePcts: [97]
topics: ["amqp", "messaging", "php", "rabbitmq", "rabbitmq-stream", "stream-client", "message-queue", "php-library", "pub-sub", "streaming"]
stars: 46
forks: 16
openIssues: 33
closedIssues: 574
watchers: 0
contributors: 14
recentReleases: 4
createdAt: "2025-06-25T19:00:12Z"
lastCommitAt: "2026-12-21T14:40:34Z"
lastReleaseAt: "2026-10-08T12:12:07Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 63
maintainers: ["s2x", "arturbordignon", "orazal12"]
openGraphImageUrl: "https://opengraph.githubassets.com/8354c7dd373205752f1c4bda7dc6ea8ec5665c02eff0db8216e2335d9bb8e725/crazy-goat/rabbit-stream"
---

# RabbitStream

A PHP library implementing the [RabbitMQ Streams Protocol](https://github.com/rabbitmq/rabbitmq-server/blob/main/deps/rabbitmq_stream/docs/PROTOCOL.adoc) client.

It provides low-level TCP communication with a RabbitMQ broker over the native Stream protocol (port 5552), including binary frame serialization/deserialization.

## Requirements

- PHP 8.1+, 64-bit build, `psr/log ^3.0`, and `ext-mbstring` (see [Requirements](https://github.com/crazy-goat/rabbit-stream/blob/HEAD/docs/en/getting-started/requirements.md))
- RabbitMQ with the `rabbitmq_stream` plugin enabled

## Installation

```bash
composer require crazy-goat/rabbit-stream
```

## Quick Start

The snippets in this section use the stream `my-stream`. Create it once before you run them. The [Quick Start guide](https://github.com/crazy-goat/rabbit-stream/blob/HEAD/docs/en/getting-started/quick-start.md) shows the call (step 2, `createStream()`). `createStream()` throws `ProtocolException` if the stream already exists.
