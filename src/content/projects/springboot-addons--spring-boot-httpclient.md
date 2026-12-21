---
repo: "springboot-addons/spring-boot-httpclient"
name: "spring-boot-httpclient"
description: "Spring Boot AutoConfiguration starters for Apache HttpClient"
readmeQualityOk: true
url: "https://github.com/springboot-addons/spring-boot-httpclient"
language: "Java"
languages: ["Java"]
languagePcts: [99]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 6
contributors: 7
recentReleases: 0
createdAt: "2021-01-20T14:00:41Z"
lastCommitAt: "2026-12-21T10:56:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 86
undervaluedScore: 66
maintainers: ["le-zell"]
openGraphImageUrl: "https://opengraph.githubassets.com/006f9a9380dbf536a1e018df960d9c043486b8165f93f6d23a05ae198f9d581a/springboot-addons/spring-boot-httpclient"
---

# spring-boot-httpclient

Spring Boot auto-configuration for **Apache HttpClient 5**: synchronous and asynchronous clients,
connection pools, per-request configuration, authentication, retries, header propagation, Actuator
metrics and Resilience4j integration.

Published on Maven Central under `io.github.springboot-addons`.

## Compatibility

| Spring Boot | HttpClient 5 | Starter line | Recommended version |
|---|---|---|---|
| 3.3.x | 5.3.x | 1.0.x | `1.0.6` |
| 3.4.x | 5.4.x | 1.2.x | `1.2.1` |
| 3.5.x | 5.5.x | 1.3.x | `1.3.1` |
| 4.0.x | 5.5.x | 2.0.x | `2.0.3` |
| 4.1.x | 5.6.x | 2.1.x | `2.1.3` |
| 4.2.x | 5.6.x | 2.2.x | `2.2.4` |

"Recommended" is the latest release of the corresponding starter line.

`develop` (the integration branch) targets Spring Boot 4.2.x; current version `2.2.5-SNAPSHOT`,
last release `2.2.4`. Fixes are promoted to `hc5-sb42` and backported to the other `hc5-*`
branches by cherry-pick.

Java 17 is the runtime target. The build runs on JDK 17 up to JDK 25.
