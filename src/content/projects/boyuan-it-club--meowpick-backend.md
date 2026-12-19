---
repo: "Boyuan-IT-Club/Meowpick-Backend"
name: "Meowpick-Backend"
description: "Meowpick Backend"
originalDescription: "花狮选课猫 后端"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Boyuan-IT-Club/Meowpick-Backend"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 10
forks: 4
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2025-06-30T12:08:42Z"
lastCommitAt: "2026-12-19T16:46:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 79
maintainers: ["Eagle233Fake", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/913503fe6a59483a551dcd035401ca20ae37782cb506ba1707ed7b9eb1e3ff2c/Boyuan-IT-Club/Meowpick-Backend"
---

# Meowpick Backend

Meowpick（花狮选课猫）is a course review platform for WeChat Mini Programs. This repository provides the backend API, covering WeChat login, user profiles, course and teacher search, comments, likes, course addition proposals, administrator approval, and operation logs.

## Tech Stack

- Go 1.26.0
- Gin
- MongoDB (approval and withdrawal depend on transactions, so a replica set or sharded cluster is required)
- Redis (cache; MongoDB is the source of truth for business data and basic mappings)
- Google Wire
- Swagger / OpenAPI 3.1
- Docker
