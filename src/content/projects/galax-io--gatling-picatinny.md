---
repo: "galax-io/gatling-picatinny"
name: "gatling-picatinny"
description: "Gatling DSL extensions — feeders, profile management, transactions, assertions, Redis integration, and utility functions"
readmeQualityOk: true
url: "https://github.com/galax-io/gatling-picatinny"
language: "Scala"
languages: ["Scala"]
languagePcts: [67]
topics: ["gatling", "performance", "performance-testing", "gatling-plugin", "dsl", "feeders", "java", "jwt", "kotlin", "load-testing"]
stars: 14
forks: 1
openIssues: 1
closedIssues: 160
watchers: 1
contributors: 20
recentReleases: 0
createdAt: "2024-03-24T11:08:27Z"
lastCommitAt: "2026-12-26T22:44:13Z"
lastReleaseAt: "2025-11-10T20:46:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 69
maintainers: ["jigarkhwar", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8483d06e38df1a3b32de98a121d27efcd512a1c8d06c03745a63b1567cb529a/galax-io/gatling-picatinny"
---

# Gatling Picatinny

Gatling DSL extensions library for Scala, Java, and Kotlin — structured config with secret masking, composable Faker data feeders, signed JWTs, Redis actions, `SessionStorage`, JSON/XML body templates, YAML traffic profiles, pause-inclusive transactions, startup diagnostics, and OpenNFR assertions.

## What and Why

Gatling Picatinny is a `Test`-scoped library that plugs into the standard Gatling `3.13.x` DSL without replacing the Gatling runtime or bundling a `logback.xml`. You write normal Gatling simulations and reach for Picatinny where the core DSL leaves gaps: environment config overrides, synthetic and external test data, JWT token minting, shared Redis/`SessionStorage` state, pause-inclusive transaction metrics, and OpenNFR `v0.8.0` SLA enforcement.

## Compatibility

| Picatinny version | Gatling | Scala | Java | Branch |
|---|---|---|---|---|
| `1.12.0` – latest (`v1.31.0`, [Releases][releases] · [Maven Central][maven]) | `3.13.x` (`3.13.5`) | `2.13` (`2.13.18`) | `17+` | `main` |
| `0.16.0` – `0.18.2` (archived) | `3.11.x` | `2.13` | `17+` | — |

`main` tracks the newest stable Gatling release; `0.18.2` is archived and no longer actively developed.
