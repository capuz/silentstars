---
repo: "CodelineAtyab/RedStackExperimentProject"
name: "RedStackExperimentProject"
description: "Collaborative Java learning sandbox for Team Red Stack"
readmeQualityOk: true
url: "https://github.com/CodelineAtyab/RedStackExperimentProject"
language: "Java"
languages: ["Java"]
languagePcts: [98]
stars: 5
forks: 0
openIssues: 71
closedIssues: 47
watchers: 0
contributors: 24
recentReleases: 0
createdAt: "2026-10-17T18:47:10Z"
lastCommitAt: "2026-12-06T12:21:16Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 45
maintainers: ["wafaalaamri", "Maryam977i", "alsiyabi17"]
openGraphImageUrl: "https://opengraph.githubassets.com/38029b98c9f4e80a8737eb992b734833d92eff0d15e90d2829df6959ed8576ec/CodelineAtyab/RedStackExperimentProject"
---

## About This Project

**RedStackExperimentProject** is a collaborative Java learning sandbox for Team Red Stack. It gives every team member their own personal package to experiment, practice, and grow their Java skills — sprint by sprint.

### Tech Stack
- **Language:** Java 17
- **Build Tool:** Maven
- **Entry Point:** `org.example.litedesk.Main`

### Project Structure

All member work lives under `experiments_area`, inside a directory named after the contributor: `from_<name>` (e.g. `from_atyab`, `from_ishaq`). Inside your own directory, create **one directory per exercise, sprint mini project, or Maven project**. Do not leave files loose in `experiments_area/from_<name>/`.

#### Allowed layouts

**1. Practice folder** — for standalone `.java` files (CodingBat, exercises, small programs):

```
experiments_area/
└── from_<name>/
    └── <practice-topic>/          # e.g. CodingBat, HelloWorld, project1
        ├── HelloWorld.java
        └── Warmup1.java
```

All `.java` files directly inside that folder are compiled together with `javac`. Files that reference each other must live in the same folder. Create a separate folder per exercise so class names don't collide.
