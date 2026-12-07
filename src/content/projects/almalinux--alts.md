---
repo: "AlmaLinux/alts"
name: "alts"
description: "AlmaLinux Test System"
readmeQualityOk: true
url: "https://github.com/AlmaLinux/alts"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 9
forks: 15
openIssues: 6
closedIssues: 4
watchers: 8
contributors: 25
recentReleases: 0
createdAt: "2021-04-12T19:17:50Z"
lastCommitAt: "2026-12-07T14:02:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 85
undervaluedScore: 72
maintainers: ["anfimovdm", "eabdullin1"]
openGraphImageUrl: "https://opengraph.githubassets.com/14bd00b2da62b23b8cd52c64043b25138e13884ce9abf194a4958f33271bbd4b/AlmaLinux/alts"
fundingLinks: ["GITHUB:https://github.com/AlmaLinux", "OPEN_COLLECTIVE:https://opencollective.com/almalinux-os-foundation"]
discussionCount: 0
---

System overview
--

AlmaLinux Test System (ALTS) - is a way to test rpm packages under realistic circumstances, on real systems with installation, launching, integrity checks, etc. If needed, it also supports third-party test scripts.

AlmaLinux Test System is designed to be a fast, scalable and easily maintainable solution for end-to-end packages testing. 

The system consists of the ALTS scheduler and the ALTS worker. The scheduler sends received test tasks to RabbitMQ queues and monitors them. The worker takes a task from the RabbitMQ queues, manages the test environment and reports task results to the Web-Server.

The process of picking up a created task is:
- Starting up a clean environment like Docker or OpenNebula with its initial configurations;
- An attempt to install a package to the system;
- The package integrity check

The system contains several parts:
