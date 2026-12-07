---
repo: "SonarSource/sonar-plugin-api"
name: "sonar-plugin-api"
description: "API to develop plugins for SonarQube (Server, Cloud) and SonarQube for IDE"
readmeQualityOk: true
url: "https://github.com/SonarSource/sonar-plugin-api"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 29
forks: 10
openIssues: 0
closedIssues: 0
watchers: 17
contributors: 80
recentReleases: 0
createdAt: "2022-04-07T09:47:19Z"
lastCommitAt: "2026-12-07T14:04:02Z"
lastReleaseAt: "2022-11-29T17:15:56Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 53
maintainers: ["renovate[bot]", "emma44-m", "henryju"]
openGraphImageUrl: "https://opengraph.githubassets.com/9cf78766ab51529c7b135a25747c80e8be159af3776a21b91480031991e34fe6/SonarSource/sonar-plugin-api"
---

# Sonar plugin API

This repository contains the Java API for developing plugins for SonarQube Server, SonarQube Cloud, and SonarQube for IDE. Continue to the plugin-development and dependency documentation below to use the API.

To learn more about the SonarQube product family, visit the [Sonar website](https://www.sonarsource.com/products/sonarqube/).

This component was extracted out of SonarQube and has been released independently since v9.5.

The API is built with JDK 17.

## Developing plugins

See documentation [here](https://docs.sonarqube.org/latest/extend/developing-plugin/) about how to use the `sonar-plugin-api` to develop plugins.

## Dependency

The API was relocated when it was extracted out of SonarQube. Its new coordinates are:

```
org.sonarsource.api.plugin:sonar-plugin-api:<version>
```

You can find it in [maven central](https://mvnrepository.com/artifact/org.sonarsource.api.plugin/sonar-plugin-api).
Also note that the version no longer follows SonarQube Server's versions. The `sonar-plugin-api` is now released separately.

## Changelogs

See the [releases](https://github.com/SonarSource/sonar-plugin-api/releases) for changelogs.
