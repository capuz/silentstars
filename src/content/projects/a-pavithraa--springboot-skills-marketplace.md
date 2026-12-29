---
repo: "a-pavithraa/springboot-skills-marketplace"
name: "springboot-skills-marketplace"
description: "Spring Boot Skill for Claude Code and Codex"
readmeQualityOk: true
url: "https://github.com/a-pavithraa/springboot-skills-marketplace"
language: "Python"
languages: ["Python", "Java"]
languagePcts: [65, 22]
topics: ["claude-code", "claude-skills", "codex-skills", "spring-boot"]
stars: 83
forks: 12
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-01-07T14:12:06Z"
lastCommitAt: "2026-12-29T08:05:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 47
maintainers: ["a-pavithraa"]
openGraphImageUrl: "https://opengraph.githubassets.com/89d540f1e40120d47c1b3d2802b190f30432040847e2d0ac477c8bd30ef286fc/a-pavithraa/springboot-skills-marketplace"
---

# Spring Boot Skills Marketplace

**Spring Modulith checks your module boundaries. The team harness runs it as a gate, adds the Spring runtime, null-safety and test rules it doesn't cover, and, if you ask, hooks so coding agents can't get around them.**

Claude Code and Codex skills for **Spring Boot 4 and Java 25**, on Maven or Gradle. The main one, `spring-boot-team-harness`, gives every developer on a team the same agent setup and makes `./mvnw verify` (or `./gradlew build`) check for the mistakes agents make, and fail on the ones that break production. It also installs on Spring Boot 3, without the rules that only hold on Boot 4. The others create, migrate, test and review Spring Boot projects.

Each skill was trialled with and without it, and content that made no difference was cut ([results](#trial-results)).

## Quick start

Claude Code:

```bash
/plugin marketplace add a-pavithraa/springboot-skills-marketplace
/plugin install springboot-architecture@springboot-skills-marketplace
```

Codex, or Claude Code with auto-update:
