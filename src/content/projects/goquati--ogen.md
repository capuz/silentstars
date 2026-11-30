---
repo: "goquati/ogen"
name: "ogen"
description: "Idiomatic OpenAPI generator for Kotlin and KMP"
readmeQualityOk: true
url: "https://github.com/goquati/ogen"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["kmp", "kotlin", "kotlin-multiplatform", "kotlinx-serialization", "openapi", "spring-boot", "ktor"]
stars: 9
forks: 1
openIssues: 8
closedIssues: 58
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-01-28T13:27:00Z"
lastCommitAt: "2026-11-30T15:15:22Z"
lastReleaseAt: "2026-08-24T15:52:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 63
maintainers: ["klahap", "maximilian-hammerl", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f94181679ec5f9ffe59fb2a5569be1dbaba7a2cdae2e5e58032ca57e7da8c9c/goquati/ogen"
---

# ogen - OpenAPI Generator for Kotlin

`ogen` is a Gradle plugin that generates Kotlin code from OpenAPI specifications. It is designed to be idiomatic,
supporting both Kotlin Multiplatform (KMP) and modern server/client frameworks.

## Features

- **Type-safe Models**: Kotlin data classes and enums with
  [kotlinx.serialization](https://github.com/Kotlin/kotlinx.serialization) support.
- **Shared Models**: models can be generated in a separate Gradle module, shared between server and client.
- **Advanced OpenAPI Support**: OpenAPI 3.0, 3.1 and 3.2, including `oneOf` (via sealed interfaces), `allOf`,
  `anyOf`, and complex nested schemas.
- **Kotlin Multiplatform**: generates code into the appropriate source sets of KMP projects.
- **Spring Boot Server**: server interfaces for Spring Boot 4 (WebFlux), optionally with typed responses.
- **Ktor Client**: Ktor clients for every platform (a Ktor server generator is planned).
- **Bean Validation**: optional Jakarta Bean Validation annotations from the schemas' validation keywords.
- **Multipart and binary bodies**: `multipart/form-data` (including file uploads), binary and text request bodies.
