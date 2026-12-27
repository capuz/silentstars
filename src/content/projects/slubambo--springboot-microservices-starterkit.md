---
repo: "slubambo/SpringBoot-Microservices-StarterKit"
name: "SpringBoot-Microservices-StarterKit"
description: "Accelerate your Spring Boot microservices development with our comprehensive Starter Kit. This repository provides a robust foundation for building scalable microservices architecture, complete with service discovery, API gateway, authentication, database connectivity, auditing, role-based access control, and seamless communication between services"
readmeQualityOk: true
url: "https://github.com/slubambo/SpringBoot-Microservices-StarterKit"
language: "Java"
languages: ["Java"]
languagePcts: [97]
topics: ["auditing-jpa-entities", "authentication", "gateway", "jwt-authentication", "microservices", "role-based-access-control", "springboot"]
stars: 10
forks: 4
openIssues: 6
closedIssues: 23
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2024-03-20T12:56:50Z"
lastCommitAt: "2026-12-27T15:39:22Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 94
undervaluedScore: 53
maintainers: ["slubambo"]
openGraphImageUrl: "https://opengraph.githubassets.com/640aea885a8a74792061737f3d0f436c52d7a31a79c73b6204cffa9463fcacf4/slubambo/SpringBoot-Microservices-StarterKit"
discussionCount: 0
---

# Spring Boot Microservices Starter Kit

A working set of Spring Boot microservices to start your own project from. Sign-in, a gateway, service discovery, databases, tests and CI are in place, and one command adds a new service.

Built with Java 25, Spring Boot 4.2, Spring Cloud 2026.0 and PostgreSQL 18.

Coming from version 1? Read [Upgrading from 1.x](https://github.com/slubambo/SpringBoot-Microservices-StarterKit/blob/HEAD/docs/upgrading-from-1.x.md).

## Quick start

You need Docker with Docker Compose. You do not need Java or Maven for this.

```bash
git clone https://github.com/slubambo/SpringBoot-Microservices-StarterKit.git
cd SpringBoot-Microservices-StarterKit
cp .env.example .env
docker compose up -d --build --wait
./scripts/smoke-test.sh
```

The first build downloads everything it needs, so it takes a few minutes. The last command signs up a user and tries the main features.

Then open the API docs at <http://localhost:18765/swagger-ui.html>:
