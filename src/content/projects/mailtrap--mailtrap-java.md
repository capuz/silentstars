---
repo: "mailtrap/mailtrap-java"
name: "mailtrap-java"
description: "Official mailtrap.io Java client"
readmeQualityOk: true
url: "https://github.com/mailtrap/mailtrap-java"
homepage: "https://mailtrap.io"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 10
forks: 1
openIssues: 0
closedIssues: 8
watchers: 8
contributors: 12
recentReleases: 1
createdAt: "2024-05-29T16:54:25Z"
lastCommitAt: "2026-12-22T08:54:25Z"
lastReleaseAt: "2026-10-08T06:05:12Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 73
maintainers: ["Rabsztok", "mklocek", "oshchyhol"]
openGraphImageUrl: "https://opengraph.githubassets.com/d95b7f2c747f94227d0689b655ab6495aedf5b4e944bdcd66be31a9e6d286725/mailtrap/mailtrap-java"
---

# Mailtrap Java client - Official

## Prerequisites

To get the most of this official Mailtrap.io Java SDK:

- [Create a Mailtrap account](https://mailtrap.io/signup)
- [Verify your domain](https://mailtrap.io/sending/domains)

## Install package

As a Maven dependency:

```xml

<dependency>
    <groupId>io.mailtrap</groupId>
    <artifactId>mailtrap-java</artifactId>
    <version>1.12.1</version>
</dependency>
```

As a Gradle Groovy dependency:

```groovy
implementation 'io.mailtrap:mailtrap-java:1.12.1'
```

As a Gradle Kotlin DSL dependency:

```kotlin
implementation("io.mailtrap:mailtrap-java:1.12.1")
```

## Usage

### Minimal usage (Transactional sending)

The quickest way to send a single transactional email with only the required parameters:
