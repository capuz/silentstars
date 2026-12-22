---
repo: "fpawel/kudoretro"
name: "kudoretro"
description: "Self-hosted team retrospectives with real anonymity and kudos. Single binary, SQLite."
readmeQualityOk: true
url: "https://github.com/fpawel/kudoretro"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [61, 26]
topics: ["agile", "anonymous-feedback", "golang", "htmx", "kudos", "retro", "retrospective", "scrum", "self-hosted", "sqlite"]
stars: 10
forks: 2
openIssues: 7
closedIssues: 44
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-07T12:22:06Z"
lastCommitAt: "2026-12-22T10:40:04Z"
lastReleaseAt: "2026-12-22T08:00:21Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 97
undervaluedScore: 53
maintainers: ["fpawel", "rajvveer"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a104f6c1b6e9ad64033bd6be4b0884bf474f8d9141dd0b3ce02810e78765319/fpawel/kudoretro"
discussionCount: 0
---

# KudoRetro

[Get the latest release](https://github.com/fpawel/kudoretro/releases/latest)

KudoRetro is a self-hosted team retrospective app with anonymous feedback, kudos for specific teammates, one Go binary, and SQLite.

## What teams can do

- Collect cards anonymously, reveal and group them, then vote on cards and themes.
- Send kudos to a teammate and react to each message.
- Keep action items with an owner across retrospectives.
- Follow the board live while teammates make changes.

## Quick start with Docker

You need Docker and OpenSSL. Set a session secret and create a persistent data volume:

```sh
export COOKIE_SECRET="$(openssl rand -hex 32)"
docker volume create kudoretro-data
```

Create your team and first administrator, then start the server:

```sh
docker run --rm -v kudoretro-data:/data -e COOKIE_SECRET -e BASE_URL=http://localhost:8080 ghcr.io/fpawel/kudoretro:latest team create --name "Example Team" --admin-name "Alex Example" --admin-email "admin@example.com"
docker run -d --name kudoretro -p 8080:8080 -v kudoretro-data:/data -e COOKIE_SECRET -e BASE_URL=http://localhost:8080 ghcr.io/fpawel/kudoretro:latest
```
