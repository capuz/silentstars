---
repo: "dellarb/registreasy"
name: "registreasy"
description: "Lightweight, self-hosted Docker image registry. One container, two simple accounts, optional public pulls."
readmeQualityOk: true
url: "https://github.com/dellarb/registreasy"
homepage: "https://hgolabs.com/registreasy/"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [54, 26]
topics: ["container-registry", "docker-registry", "docker-registry-authentication", "docker-registry-private", "docker-registry-ui", "homelab", "self-hosted", "single-container"]
stars: 133
forks: 7
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-12-02T13:58:00Z"
lastCommitAt: "2026-12-28T13:32:45Z"
lastReleaseAt: "2026-12-28T13:35:23Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 28
maintainers: ["dellarb", "berenebot-agent"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f908505db89b104d60a7426e26c02e8329aeae7c9c1742f2273fdda26d8ee42/dellarb/registreasy"
---

## Why Registreasy?

- **One container, one port, one data folder.** Back up `./data` and keep your deployment configuration and credentials with it.
- **Simple users that match how you work.** Two accounts, and exactly that much.
- **See what you have.** A web page lists tagged images by repository and previews deletes before you confirm.

| Account | Can do |
| --- | --- |
| 🔑 `push` | Read images, publish images, delete tags in the web page |
| 👀 `pull` | Read images only. Leave `PULL_PASSWORD` unset to skip it and allow anonymous pulls |

Built on the [CNCF Distribution](https://distribution.github.io/distribution/) registry behind Nginx. Works with plain `docker login`, `push`, `pull` and Compose.

## Quick start

`docker-compose.yml`:

```yaml
services:
  registreasy:
    image: ghcr.io/dellarb/registreasy:latest
    restart: unless-stopped
    ports:
      - "0.0.0.0:5000:5000"   # LAN-reachable
    environment:
      PUSH_PASSWORD: "replace-with-a-long-random-push-password"
      PULL_PASSWORD: "replace-with-a-long-random-pull-password"   # omit to allow pulls with no password
    volumes:
      - ./data:/data
```
