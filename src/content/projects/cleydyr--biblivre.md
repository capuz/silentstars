---
repo: "cleydyr/biblivre"
name: "biblivre"
description: "Biblioteca Livre Internacional - an open source library management system and OPAC. Forked from https://github.com/Biblivre/Biblivre-5"
readmeQualityOk: true
url: "https://github.com/cleydyr/biblivre"
homepage: "https://biblivre.org.br"
language: "PLpgSQL"
languages: ["PLpgSQL", "Java", "JavaScript"]
languagePcts: [33, 33, 26]
topics: ["opac", "library-management-system"]
stars: 16
forks: 11
openIssues: 53
closedIssues: 185
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2018-09-22T16:29:30Z"
lastCommitAt: "2026-12-04T19:21:49Z"
lastReleaseAt: "2019-07-28T16:55:06Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 95
undervaluedScore: 75
maintainers: ["cleydyr", "renovate[bot]", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/effa70bf579286bb124160ea5f02c4611f033b14e3855f986907a8a962a05f7a/cleydyr/biblivre"
fundingLinks: ["GITHUB:https://github.com/cleydyr"]
discussionCount: 1
---

# Biblivre

Biblioteca Livre Internacional - an open source library management system and OPAC: www.biblivre.org.br

## Build and deploy

There are basically two ways to build and deploy:
1. installing the dependencies manually in your system; and
2. using Docker and Docker Compose

2\. is the easiest way as it only requires setting up Docker and Docker Compose, while 1\. gives you more control over the system parts and also makes the database persistent by default. However 1\. is trickier to perform, revert the changes and start over when compared to 2\., so we will only provide instructions on how to generate the war file and build the initial database.

### Dependencies
To build and deploy it's necessary to have in your system
1. JDK (version 25 or newer)
1. Maven
1. Docker (optional, but required for testing and for using the developer, docker and docker-compose profiles)
1. Docker Compose (optional, but required for using the docker-compose profile)

If you're setting up the system manually, you'll also need as a minimum:
1. Tomcat (version 10 or newer)
1. PostgreSQL (version 11 or newer)

### Manual installation

#### Generating the WAR file
Run

```
mvn clean package
```
