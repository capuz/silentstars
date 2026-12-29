---
repo: "ecotoneframework/php-ddd-cqrs-event-sourcing-symfony-laravel-ecotone"
name: "php-ddd-cqrs-event-sourcing-symfony-laravel-ecotone"
description: "Ecotone - ES DDD CQRS PHP Symfony Laravel example"
readmeQualityOk: true
url: "https://github.com/ecotoneframework/php-ddd-cqrs-event-sourcing-symfony-laravel-ecotone"
language: "PHP"
languages: ["PHP"]
languagePcts: [85]
topics: ["cqrs", "ecotone", "symfony", "php", "event-sourcing", "ddd", "domain-driven-design", "laravel"]
stars: 108
forks: 24
openIssues: 0
closedIssues: 0
watchers: 8
contributors: 5
recentReleases: 0
createdAt: "2021-03-07T19:58:16Z"
lastCommitAt: "2026-12-29T10:25:57Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 22
maintainers: ["dgafka"]
openGraphImageUrl: "https://opengraph.githubassets.com/d860907c987a6f5cb8924355999b78b360c64e6e4898df5938ba6238b37ea43a/ecotoneframework/php-ddd-cqrs-event-sourcing-symfony-laravel-ecotone"
---

# Ecotone Framework Demo Application

> **This is a read only repository.** Issues and pull requests are disabled here. Please [open an issue at Ecotone-Dev](https://github.com/ecotoneframework/ecotone-dev/issues), and we will review it and create a solution for it.

# Objectives

- To provide a simple example of how to implement `Domain Driven Design` and `Messaging Architecture` in PHP.  
- To show how to implement `CQRS`, `Event Sourcing` and `Hexagonal Architecture` in PHP.
- To show how to implement `Resilient`amd `Observable` `Microservices` in PHP.

# Playing with the demo

Run `docker-compose build --pull && docker-compose up -d` to start all services, and wait for them to start `docker-compose logs -f`.

This Demo provides two integrated Applications. 

- Customer Service - which allows for reporting issues by customers
- Backoffice Service - which allows for working on tickets by employees

Services communicate with each other using `RabbitMQ` with `Ecotone's Distributed Bus`.  

### If you do have problems running example, possibly you may need to fix file permissions

> sudo chown -R YOUR_GROUP:YOUR_USER .
