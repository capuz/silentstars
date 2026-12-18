---
repo: "anderson17ads/brazilbank"
name: "brazilbank"
description: "Brazil Bank is a banking application built with Java 8 and Spring Boot, following the Hexagonal Architecture (Ports and Adapters) approach."
readmeQualityOk: true
url: "https://github.com/anderson17ads/brazilbank"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["clean-code", "code", "gradle", "hexagonal-architecture", "java", "java-8", "loombok", "postgresql", "spring", "spring-boot"]
stars: 43
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-08-25T13:09:06Z"
lastCommitAt: "2026-12-18T15:03:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 39
maintainers: ["anderson17ads"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0a1a0dcd0d57b4ca35cf0ec0944b3f9119a678a9e6f7c9c9008d3a177644540/anderson17ads/brazilbank"
---

# Brazil Bank

**Brazil Bank** is a banking application built with **Java 8** and **Spring Boot**, following the **Hexagonal Architecture (Ports and Adapters)** approach.  
The goal of this project is to provide a clean, maintainable, and scalable design where business rules are completely decoupled from frameworks and external dependencies.

---

## 🚀 Features
- Account domain with business rules separated in services
- REST API built with Spring Boot
- PostgreSQL integration using Spring Data JPA
- Login with hashed passwords and signed tokens (JWT); each customer only reaches their own data
- Asynchronous transfer notifications with RabbitMQ and the transactional outbox pattern
- Daily savings yield paid by a Spring Batch job, in chunks, restartable from where it stopped
- Nightly cleanup job that deletes old rows in small batches (sent outbox events, inactive login attempts, job history)
- Domain-driven approach with `entities`, `value objects`, and `enums`
- Decoupled infrastructure layer for persistence and external adapters
- Lombok to reduce boilerplate code

---
