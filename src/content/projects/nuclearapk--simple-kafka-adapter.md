---
repo: "NuclearAPK/Simple-Kafka_Adapter"
name: "Simple-Kafka_Adapter"
description: "Full-featured adapter for 1C"
originalDescription: "Полнофункциональный адаптер для 1С"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/NuclearAPK/Simple-Kafka_Adapter"
language: "C++"
languages: ["C++"]
languagePcts: [88]
topics: ["1c", "1c-enterprise", "kafka", "avro", "protobuf"]
stars: 148
forks: 29
openIssues: 0
closedIssues: 62
watchers: 14
contributors: 6
recentReleases: 0
createdAt: "2023-03-04T10:23:08Z"
lastCommitAt: "2026-12-02T09:29:29Z"
lastReleaseAt: "2023-12-19T20:28:34Z"
status: "thriving"
tags: []
healthScore: 94
undervaluedScore: 39
maintainers: ["NuclearAPK", "vgtitov", "asosnoviy"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba5206b8e919d7da5aed52266cee55a8912988c3ecdef97199e90c6a03090e59/NuclearAPK/Simple-Kafka_Adapter"
---

# Simple Kafka Connector 1C

External component, an adapter for 1C, that allows writing messages to, as well as reading messages from, Apache Kafka topics.

The component uses the [Librdkafka](https://github.com/confluentinc/librdkafka) library.

Full support for [**Exactly-Once**](https://github.com/NuclearAPK/Simple-Kafka_Adapter/blob/HEAD/docs/transactions.md) semantics. [Usage examples](https://github.com/NuclearAPK/Simple-Kafka_Adapter/blob/HEAD/docs/examples/transactions_examples.md).

Support for AVRO and Protocol Buffers (Protobuf) for reading and writing binary data formats is implemented.

Integration with Confluent Schema Registry for centralized management of data schemas.

[Background reading (push mode)](https://github.com/NuclearAPK/Simple-Kafka_Adapter/blob/HEAD/docs/consumer.md#фоновое-чтение-push-режим): the component reads messages in a background thread and passes them in batches to a 1C external event, without polling the broker from code. [Form example](https://github.com/NuclearAPK/Simple-Kafka_Adapter/blob/HEAD/docs/examples/push_consumer.md).

Experimental support for working with queues (share groups)
