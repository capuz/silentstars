---
repo: "JustCodes/loafer-go"
name: "loafer-go"
description: "Lib for Go with Async pooling of AWS/SQS messages and Producer of AWS/SNS messages"
readmeQualityOk: true
url: "https://github.com/JustCodes/loafer-go"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["aws", "aws-sqs", "go", "golang", "golang-library"]
stars: 12
forks: 5
openIssues: 0
closedIssues: 1
watchers: 4
contributors: 8
recentReleases: 0
createdAt: "2023-02-06T02:42:47Z"
lastCommitAt: "2026-12-07T12:34:00Z"
lastReleaseAt: "2024-08-28T12:29:26Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 42
maintainers: ["josuedeavila"]
openGraphImageUrl: "https://opengraph.githubassets.com/33f4f20dbf9ba3bd8f6c2355934292f914468b642af624f2ae3a0f2af1295e00/JustCodes/loafer-go"
fundingLinks: ["GITHUB:https://github.com/brilvio"]
---

# Loafer Go

Loafer Go is a lightweight Go library designed for high-throughput and concurrent processing of messages from AWS SQS queues and sending to AWS SNS topics.

---

## ✨ Features

- ✅ **Concurrent Message Consumers** with fixed worker pool size
- ✅ **FIFO Grouped Processing** 
  - Based `MessageGroupId` and custom fields (loafergo.PerGroupID)
  - Parallel (loafergo.Parallel)
- ✅ **SNS Producer** with support for both standard and FIFO topics
- ✅ **SQS Batch Receive and Parallel Handling**
- ✅ **Batched Deletes** (`sqs.RouteWithDeleteBatch`) — up to 10x fewer delete API calls
- ✅ **Simple API** with clean abstractions and interfaces
- ✅ **Test Coverage & Benchmarks**
- ✅ **Fully Configurable** via functional options

---

## 📦 Installation

```bash
go get -u github.com/justcodes/loafer-go/v2
```

Import into your project:

```go
import "github.com/justcodes/loafer-go/v2"
```

---

## 🚀 Quickstart Example

Start by writing a main application that produces messages to SNS and consumes from SQS.

[example](https://github.com/JustCodes/loafer-go/blob/HEAD/example)

---

## 🐳 Local Development (with LocalStack)

Make sure you have Docker installed.
