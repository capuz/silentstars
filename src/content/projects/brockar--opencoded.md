---
repo: "brockar/opencoded"
name: "opencoded"
description: "Docker image for OpenCode AI — packaged with Docker Compose, web UI + CLI support, and GHCR publishing workflow. Infrastructure-only repo for running OpenCode in containers."
readmeQualityOk: true
url: "https://github.com/brockar/opencoded"
language: "Shell"
languages: ["Shell"]
languagePcts: [69]
topics: ["ai", "ai-agents", "ai-coding", "ai-tools", "code", "docker", "docker-compose", "docker-container", "docker-image", "opencode"]
stars: 16
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-17T02:36:09Z"
lastCommitAt: "2026-12-05T12:30:15Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 20
maintainers: ["brockar"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1159672549/0113e947-acc7-4295-b40c-e3f8497939a4"
---

# OpenCode Dev Container

- [OpenCode Dev Container](#opencode-dev-container)
  - [Features](#features)
  - [Quick Start](#quick-start)
    - [Clone the repository](#clone-the-repository)
    - [Prerequisites](#prerequisites)
    - [Use Docker Compose](#use-docker-compose)
    - [Use the helper script](#use-the-helper-script)
  - [Docker Run Examples](#docker-run-examples)
    - [Web Server](#web-server)
    - [Terminal Mode](#terminal-mode)
  - [Configuration](#configuration)
    - [Helper Script Environment Variables](#helper-script-environment-variables)
    - [Volume Mounts](#volume-mounts)
    - [Environment Variables](#environment-variables)
  - [Shell Alias](#shell-alias)
  - [Customize the Container Image](#customize-the-container-image)

This container runs [OpenCode 2](https://opencode.ai/v2/docs) inside Docker, in web or terminal mode.

## Features

- Use OpenCode in a browser or terminal.
- Keep settings, sessions, and provider credentials across restarts.
- Mount an SSH key to use Git over SSH.
- Run [one container per project](https://github.com/brockar/opencoded/blob/HEAD/docs/multiple_instances.md) on separate ports.
