---
repo: "jeka-dev/jeka"
name: "jeka"
description: "Next-Gen Build Tool for Java & Co."
readmeQualityOk: true
url: "https://github.com/jeka-dev/jeka"
homepage: "https://jeka.dev"
language: "Java"
languages: ["Java"]
languagePcts: [97]
topics: ["java", "build-tool", "kotlin", "ci-cd", "maven-repository"]
stars: 176
forks: 20
openIssues: 8
closedIssues: 243
watchers: 6
contributors: 12
recentReleases: 0
createdAt: "2015-04-11T09:21:57Z"
lastCommitAt: "2026-12-29T17:05:26Z"
lastReleaseAt: "2023-11-13T22:58:32Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 45
maintainers: ["djeang", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/7826b449f8ad2e33ef51c2d075cb404208a4f4d99d7f99dfb1fb866f2cdb8e23/jeka-dev/jeka"
discussionCount: 8
---

_____
**⭐ Support the Project ⭐**

If you find this project useful, please consider giving it a ⭐ on GitHub! Your support helps the project grow and reach more developers. 😊
_____

# JeKa

**The build tool that speaks Java.** Configure with properties. Customize with Java.

JeKa builds Java projects as Maven or Gradle do, runs Java code as scripts, and runs applications straight from their
Git repository. No XML, no DSL: standard needs go in a properties file, the rest is plain Java in your repo.

- **< 2 MB**: a single zero-dependency JAR, no daemon.
- **11.0 s**: first test run in a fresh sandbox (Maven 14.9 s, Mill 19.7 s, Gradle 27.7 s).
- **4.3 s**: warm JAR build with its tests, no daemon (Gradle 4.0 s with its daemon, 11.2 s without; Maven 5.4 s,
  Mill 7.1 s).

## 👀 What It Looks Like

The complete build of a Spring Boot microservice: 12 lines. The
[same build](https://github.com/jeka-dev/benchmark-jeka-maven-gradle/tree/master/minimal-builds) takes 22 with Gradle and
45 with Maven.

```properties
# jeka.properties
jeka.version=0.12.4
jeka.java.version=25
jeka.classpath=dev.jeka:springboot-plugin
@springboot=on
```
