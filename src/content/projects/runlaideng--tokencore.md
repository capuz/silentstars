---
repo: "RunlaiDeng/tokencore"
name: "tokencore"
description: "The core components of the blockchain wallet backend, support a variety of blockchain address generation and offline signatures"
readmeQualityOk: true
url: "https://github.com/RunlaiDeng/tokencore"
language: "Java"
languages: ["Java"]
languagePcts: [91]
topics: ["doge", "bsv", "bch", "ltc", "trx", "btc", "eth", "omni", "filecoin", "blockchain"]
stars: 320
forks: 36
openIssues: 0
closedIssues: 4
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2019-01-22T10:30:29Z"
lastCommitAt: "2026-12-26T23:02:56Z"
lastReleaseAt: "2020-07-26T15:15:46Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 96
undervaluedScore: 35
maintainers: ["RunlaiDeng"]
openGraphImageUrl: "https://opengraph.githubassets.com/d387039c9f84972ca3a5c24bb6817a83ff4eff4e9aca6bef03189ba8ce438e41/RunlaiDeng/tokencore"
discussionCount: 4
---

# Tokencore

Java library for wallet address derivation, encrypted local keystores, and
transaction signing. This is a library, not a custody service, blockchain node,
transaction broadcaster, or production security audit.

## 30-second quick start

Use a **full JDK 21 or 25** (no separate Gradle installation). The library jar
targets the Java 8 API and bytecode for older consumers.

```bash
git clone https://github.com/RunlaiDeng/tokencore.git
cd tokencore
./gradlew quickStart
./gradlew clean build
```

On Windows use `gradlew.bat`. The walkthrough derives two addresses and signs
one EIP-1559 example entirely offline. Its key is deliberately public; never
fund any address it derives. The Gradle wrapper will fetch build dependencies
on its first run. It does not contact blockchain networks during the example
or tests. Developers can opt into the separate [read-only network checks](https://github.com/RunlaiDeng/tokencore/blob/HEAD/docs/live-network-readonly.md).

中文快速开始：安装完整的 JDK 21 或 25，运行 `./gradlew quickStart` 查看
离线示例，运行 `./gradlew clean build` 构建与测试。示例仅用公开测试密钥，
不会广播交易；不要给示例地址转账。
