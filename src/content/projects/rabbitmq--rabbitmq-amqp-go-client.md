---
repo: "rabbitmq/rabbitmq-amqp-go-client"
name: "rabbitmq-amqp-go-client"
description: "Golang RabbitMQ client for AMQP 1.0"
readmeQualityOk: true
url: "https://github.com/rabbitmq/rabbitmq-amqp-go-client"
homepage: "https://www.rabbitmq.com/client-libraries/amqp-client-libraries"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["amqp-client", "amqp10", "rabbitmq", "amqp1-0"]
stars: 70
forks: 12
openIssues: 4
closedIssues: 35
watchers: 6
contributors: 13
recentReleases: 0
createdAt: "2024-09-02T06:28:11Z"
lastCommitAt: "2026-12-16T14:43:54Z"
lastReleaseAt: "2026-01-22T08:02:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 52
maintainers: ["Gsantomaggio", "alkmc", "vedanthnyk25"]
openGraphImageUrl: "https://opengraph.githubassets.com/f32b51cd7c4b6ec9ad633b7bf1c3bae2f960d8b0d494a989516e360feaf890b3/rabbitmq/rabbitmq-amqp-go-client"
discussionCount: 1
---

A modern, idiomatic Go client for <b>RabbitMQ 4.x</b> built on the native <b>AMQP 1.0</b> protocol.

---

## ✨ Features

- 📤 **Publish** — simple synchronous `Publish` or high-throughput `PublishAsync` with confirmations
- 📥 **Consume** — explicit, pre-settled and manual credit control (`IssueCredits`, `Pause`, `Unpause`)
- 🌊 **Streams** — offsets, timestamps, filtering and SQL stream filters
- 🔁 **RPC** — built-in `Requester` / `Responder` with Direct Reply-To
- 🛠️ **Topology management** — declare queues (quorum, classic, stream) and exchanges
- 🔌 **Resilience** — reconnection handling and reliable publishing patterns
- 🔐 **Secure** — TLS, OAuth2 (JWT) and AMQP over WebSocket
- 📈 **Observable** — OpenTelemetry metrics

## 🚀 Quick Start

```bash
go get github.com/rabbitmq/rabbitmq-amqp-go-client
```

Then jump into the [Getting Started example](https://github.com/rabbitmq/rabbitmq-amqp-go-client/blob/HEAD/docs/examples/getting_started) or watch the video:

## 📚 Examples

All examples live in [`docs/examples`](https://github.com/rabbitmq/rabbitmq-amqp-go-client/blob/HEAD/docs/examples). Some highlights:
