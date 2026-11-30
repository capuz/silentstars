---
repo: "SonarSource/orchestrator"
name: "orchestrator"
description: "Java library for running SonarQube in tests"
readmeQualityOk: true
url: "https://github.com/SonarSource/orchestrator"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["sonarqube"]
stars: 21
forks: 7
openIssues: 0
closedIssues: 0
watchers: 21
contributors: 77
recentReleases: 0
createdAt: "2015-09-07T12:05:53Z"
lastCommitAt: "2026-11-24T15:44:43Z"
lastReleaseAt: "2022-01-17T09:36:16Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 81
undervaluedScore: 47
maintainers: ["lukasz-jarocki-sonarsource", "henryju", "sonarqube-agent[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5412d324a53c3b66892bff1ef8cc3374acd242083529d7692f18d76b37f34bf7/SonarSource/orchestrator"
---

# SonarQube Orchestrator

Orchestrator is a Java test library for installing and running SonarQube in integration tests. It provides JUnit 4 and JUnit 5 APIs for developers testing plugins and scanner integrations.

To learn more about the SonarQube product family, visit the [Sonar website](https://www.sonarsource.com/products/sonarqube/).

## JUnit 4 API

An instance of class `com.sonar.orchestrator.junit4.OrchestratorRule` can be used as `Rule` or `ClassRule`. It will represent a SonarQube server that will be started before tests, and stopped after:
