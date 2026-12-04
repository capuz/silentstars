---
repo: "hbmartin/hbmartin-detekt-rules"
name: "hbmartin-detekt-rules"
description: "A somewhat opinionated ruleset for Detekt, primarily intended to avoid crashes and bugs related to mutability."
readmeQualityOk: true
url: "https://github.com/hbmartin/hbmartin-detekt-rules"
homepage: "https://central.sonatype.com/artifact/me.haroldmartin/hbmartin-detekt-rules"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [98]
topics: ["detekt", "detekt-rules", "kotlin", "immutability", "static-analysis", "psi"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2023-07-26T22:56:45Z"
lastCommitAt: "2026-12-04T20:24:28Z"
lastReleaseAt: "2026-07-12T00:56:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 84
maintainers: ["hbmartin", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf0d563787362f6dd062ae8e0de6a72b03208dfea5a7106ead2ac96c720f27ba/hbmartin/hbmartin-detekt-rules"
---

# Hbmartin's detekt rules

These are my opinions. There are many like them but these are mine. 😄

## Quick Start

Inside of your `dependencies` block add the following: (for more details see [adding more rule sets](https://github.com/detekt/detekt#adding-more-rule-sets))
```kotlin 
detektPlugins("me.haroldmartin:hbmartin-detekt-rules:1.1.0")
```

Then add to your detekt configuration as in the section below to activate rules. Note that the AvoidFirstOrLastOnList, AvoidMutableCollections, AvoidToIntOrThrowingConversions, MutableTypeShouldBePrivate, NoDeferredResultInPublicApi, and NoUncheckedIndexing rules require [type resolution](https://detekt.dev/docs/gettingstarted/type-resolution) to be active.

## Type Resolution

Some of these rules require type resolution, which typically happens when running a `detekt*Main` task. The plain `detekt` task runs without type resolution and silently skips those rules. For more details (including instructions for multiplatform) see [Using Type Resolution](https://detekt.dev/docs/gettingstarted/type-resolution/) in the detekt docs.
