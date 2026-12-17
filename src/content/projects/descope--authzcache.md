---
repo: "descope/authzcache"
name: "authzcache"
description: "Authz cache"
readmeQualityOk: true
url: "https://github.com/descope/authzcache"
homepage: "https://docs.descope.com"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["authorization", "authz", "cache", "descope", "fga"]
stars: 30
forks: 1
openIssues: 2
closedIssues: 5
watchers: 6
contributors: 17
recentReleases: 0
createdAt: "2025-01-23T12:12:27Z"
lastCommitAt: "2026-12-16T19:13:29Z"
lastReleaseAt: "2026-09-15T12:32:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 57
maintainers: ["descope[bot]", "yosiharan", "descope-release-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e34e70758e4149176c75e3e97cd8b9af746bbf1b2f339f15660aa7f227283b7d/descope/authzcache"
---

# Descope AuthZ Cache

A high-performance authorization cache service that accelerates Fine-Grained Authorization (FGA) checks by caching authorization data locally within your cluster.

## Docker Image

The latest image from the main branch is available on [Docker Hub](https://hub.docker.com/r/descope/authzcache).

## Quick Start

Run the service with Docker:

```bash
docker run -d \
  --name authzcache \
  -p 8189:8189 \
  -e HTTP_HOST=0.0.0.0 \
  -e DESCOPE_MANAGEMENT_KEY=your_management_key_here \
  descope/authzcache:latest
```

## Configuration

### Required Environment Variables

- `DESCOPE_MANAGEMENT_KEY` - Your Descope management key for authentication, required (and recommended) scope is "FGA read/write" permissions.
