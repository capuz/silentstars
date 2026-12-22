---
repo: "zeroasiccorp/umi"
name: "umi"
description: "Universal Memory Interface (UMI)"
readmeQualityOk: true
url: "https://github.com/zeroasiccorp/umi"
language: "SystemVerilog"
languages: ["SystemVerilog", "Verilog"]
languagePcts: [43, 38]
stars: 172
forks: 22
openIssues: 22
closedIssues: 22
watchers: 8
contributors: 16
recentReleases: 0
createdAt: "2022-06-20T00:41:40Z"
lastCommitAt: "2026-12-22T20:15:22Z"
lastReleaseAt: "2024-10-29T15:09:57Z"
status: "thriving"
tags: []
healthScore: 85
undervaluedScore: 38
maintainers: ["aolofsson", "jyrj", "RiceShelley"]
openGraphImageUrl: "https://opengraph.githubassets.com/26c31b0736963c95947a26b6fae90a23761bffc9b63b8039e984ad6ec4855013/zeroasiccorp/umi"
---

# Universal Memory Interface (UMI)

## 1. Introduction

### 1.1 Design Philosophy

* Make everything addressable
* Keep it simple

### 1.2 Architecture

The Universal Memory Interface (UMI) is a transaction based standard for accessing memory through request-response message exchange patterns. UMI includes five distinct abstraction layers:

* **Protocol**: Protocol/application specific payload (Ethernet, PCIe)
* **Transaction**: Address based request-response messaging
* **Signal**: Latency insensitive signaling (packet, ready, valid)
* **Link**: Communication integrity (flow control, reliability)
* **Physical**: Electrical signaling (electrons, wires, etc.)

### 1.3 Key Features

  * independent request and response channels
  * word sizes up to 1024 bits
  * up to 256 word transfers per transaction
  * atomic transaction support
  * quality of service support
  * protection and security support
  * reserved opcodes for users and future expansion
