---
repo: "hbmartin/hbmartin-detekt-rules"
name: "hbmartin-detekt-rules"
description: "A somewhat opinionated ruleset for Detekt, primarily intended to avoid crashes and bugs related to mutability."
readmeQualityOk: true
url: "https://github.com/hbmartin/hbmartin-detekt-rules"
homepage: "https://central.sonatype.com/artifact/me.haroldmartin/hbmartin-detekt-rules"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
topics: ["detekt", "detekt-rules", "kotlin", "immutability", "static-analysis", "psi"]
stars: 5
forks: 1
openIssues: 2
closedIssues: 5
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2023-07-26T22:56:45Z"
lastCommitAt: "2026-12-29T17:38:25Z"
lastReleaseAt: "2026-07-12T00:56:54Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 84
maintainers: ["hbmartin", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf0d563787362f6dd062ae8e0de6a72b03208dfea5a7106ead2ac96c720f27ba/hbmartin/hbmartin-detekt-rules"
---

# Hbmartin's detekt rules

These are my opinions. There are many like them but these are mine. 😄

## Quick Start

The published 1.1.0 ruleset works with detekt 1.23.x. Use the [1.x instructions](https://github.com/hbmartin/hbmartin-detekt-rules/blob/1.1.0/README.md) for that release.

### 2.0 beta

`2.0.0-beta.2` targets detekt `2.0.0-alpha.8` and its `dev.detekt` Gradle plugin. The ruleset is built with JDK 21 and emits Java 17 bytecode.

Add the plugin and ruleset dependency to your `build.gradle.kts`. If you declare dependency repositories in `settings.gradle.kts`, add `mavenCentral()` there.

```kotlin
plugins {
    id("dev.detekt") version "2.0.0-alpha.8"
}

repositories {
    mavenCentral()
}

dependencies {
    detektPlugins("me.haroldmartin:hbmartin-detekt-rules:2.0.0-beta.2")
}
```

The stable `2.0.0` ruleset is planned for the stable detekt 2 release.
