---
repo: "TogetherForStudy/jxust-yqlx-server"
name: "jxust-yqlx-server"
description: "GoJxust - An open-source, self-hosted, lightweight campus service platform focused on study and daily life"
originalDescription: "GoJxust - 面向校园的开源、自托管、专注学习与生活的轻量级服务平台"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/TogetherForStudy/jxust-yqlx-server"
language: "Go"
languages: ["Go"]
languagePcts: [91]
stars: 5
forks: 3
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-06-15T17:08:50Z"
lastCommitAt: "2026-12-27T12:44:06Z"
lastReleaseAt: "2026-07-04T15:19:02Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 65
undervaluedScore: 54
maintainers: ["Sealt"]
openGraphImageUrl: "https://opengraph.githubassets.com/8638863e1d61f9e38100ed5398b638f4d4e3fd2011f5c2b00d80780ca4627feb/TogetherForStudy/jxust-yqlx-server"
discussionCount: 1
---

# GoJxust Server

The Go server for 江理一起来学 (Jiangli Study Together), providing campus services for the WeChat Mini Program, admin web pages, and MCP clients. The project uses Go 1.27.3, Gin, GORM, MySQL, and Redis.

[Server](https://github.com/TogetherForStudy/jxust-yqlx-server) · [Admin Dashboard](https://github.com/TogetherForStudy/jxust-yqlx-admin) · [WeChat Mini Program](https://github.com/TogetherForStudy/jxust-yqlx-weapp)

## Local Setup

In a clean development environment, start the dependencies first, then copy the configuration template and verify the database and Redis connection parameters.

```sh
docker compose -f docker-compose.yml up -d
cp -n cmd/apiserver/.env.example .env
```

On first startup, run `INIT_RBAC=true go run ./cmd/apiserver` to complete table migrations and default permission initialization. For subsequent runs, use `go run ./cmd/apiserver`. The template port is 8080; run `curl -fsS http://localhost:8080/health` in another terminal to confirm the service status.
