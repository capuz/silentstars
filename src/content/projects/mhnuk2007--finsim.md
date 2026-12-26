---
repo: "mhnuk2007/finsim"
name: "finsim"
description: "Pre-alpha open-source financial network simulator (synthetic data only): connect independent participant services, inject payment failures, and resolve UNKNOWN outcomes with idempotency and reconciliation. Java, Spring Boot, PostgreSQL."
readmeQualityOk: true
url: "https://github.com/mhnuk2007/finsim"
homepage: "https://finsim.mhnuk2007.tech/"
language: "Java"
languages: ["Java", "TypeScript"]
languagePcts: [70, 25]
topics: ["fintech", "financial-simulation", "open-source", "distributed-systems", "fault-injection", "idempotency", "java", "payment-simulation", "spring-boot"]
stars: 7
forks: 16
openIssues: 67
closedIssues: 126
watchers: 1
contributors: 15
recentReleases: 1
createdAt: "2026-11-08T07:34:02Z"
lastCommitAt: "2026-12-26T20:44:43Z"
lastReleaseAt: "2026-12-25T12:08:10Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 69
maintainers: ["mhnuk2007", "innocentjasmine", "sathiya6060"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1450071808/3a8aab4c-a53b-4b62-8409-475ca220b8f3"
discussionCount: 4
---

# FinSim

**An open-source simulator for financial networks: connect independent services, run realistic payment flows, and break them on purpose.**

**Live Website & Docs:** [finsim.mhnuk2007.tech](https://finsim.mhnuk2007.tech/) · **Interactive Cockpit (Demo Mode):** [finsim.mhnuk2007.tech/cockpit/](https://finsim.mhnuk2007.tech/cockpit/?tab=workbench&mode=demo&network=sandbox)

> **Status: pre-alpha.** Milestone 1 is complete and Milestone 2 is actively shipping. See the [roadmap](https://github.com/mhnuk2007/finsim/blob/HEAD/docs/roadmap.md) for planned work.

**Try it now.** Open Demo Mode above. In a fresh tab, choose **Lost Ack After Processing ($50)** once. The recipient has $550 while the transfer is `UNKNOWN`. Choose **Resolve Transfer**. The transfer should complete with the same $550.

[Compare four timeout cases](https://github.com/mhnuk2007/finsim/blob/HEAD/docs/quickstart.md#recovery-cases) · [Local and offline walkthrough](https://github.com/mhnuk2007/finsim/blob/HEAD/docs/quickstart.md) · [Known limitations](https://github.com/mhnuk2007/finsim/blob/HEAD/docs/known-limitations.md)
