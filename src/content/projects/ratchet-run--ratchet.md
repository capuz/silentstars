---
repo: "ratchet-run/ratchet"
name: "ratchet"
description: "Open-source (Apache-2.0) distributed job scheduler for Java: persistent background jobs, schedules, batches and workflows on Jakarta EE, Quarkus and Spring Boot."
readmeQualityOk: true
url: "https://github.com/ratchet-run/ratchet"
homepage: "https://ratchet.run/"
language: "Java"
languages: ["Java"]
languagePcts: [96]
topics: ["background-jobs", "cdi", "cron", "jakarta-ee", "java", "job-scheduler", "mongodb", "mysql", "postgresql", "recurring-jobs"]
stars: 38
forks: 0
openIssues: 28
closedIssues: 192
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-04-29T14:19:43Z"
lastCommitAt: "2026-12-04T19:35:05Z"
lastReleaseAt: "2026-12-02T07:12:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 49
maintainers: ["jcputney", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1224683189/867102f2-ff50-46cd-8dad-52030ead1bc4"
discussionCount: 1
---

# Ratchet

**Inject one service. Submit a method reference.**

Ratchet is an open-source (Apache-2.0) distributed job scheduler for Java. It runs persistent background jobs, recurring schedules, batches and multi-step workflows across a cluster on Jakarta EE, Quarkus, Spring Boot and Micronaut, using the database you already run (PostgreSQL, MySQL, Oracle, SQL Server or MongoDB) as the queue.

Ratchet persists, claims, executes, retries and observes the work for you. It needs no heavyweight framework and no proprietary runtime.

```java
@ApplicationScoped
public class OrderService {

    @Inject JobSchedulerService scheduler;

    public void placeOrder(Order order) {
        // Persisted, claimed, executed on a worker, retried on failure.
        scheduler.enqueueNow(() -> processOrder(order.getId()));
    }

    void processOrder(UUID orderId) { /* your business logic */ }
}
```

**[Full documentation → ratchet.run](https://ratchet.run/)**
