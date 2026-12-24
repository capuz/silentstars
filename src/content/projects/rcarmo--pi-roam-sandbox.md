---
repo: "rcarmo/pi-roam-sandbox"
name: "pi-roam-sandbox"
description: "Pi Roam in a container: web UI without sign-in, and a toolbox its agents can extend"
readmeQualityOk: true
url: "https://github.com/rcarmo/pi-roam-sandbox"
language: "JavaScript"
languages: ["JavaScript", "Shell", "Dockerfile"]
languagePcts: [46, 33, 21]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-23T12:48:13Z"
lastCommitAt: "2026-12-24T10:51:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 13
maintainers: ["rcarmo"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec1cc13e959d6b20578a55afd2b8a8088bc48f79da8cdf6bf102aa8efd279f46/rcarmo/pi-roam-sandbox"
---

# pi-roam-sandbox

[Pi Roam](https://pi.dev/roam) in a container, with its web UI ready to use: no account, no password, and a toolbox its
agents can extend.

> **Warning**
>
> **Anyone who can reach the port becomes the owner.** They can run commands as root in the container and use every
> credential in it, including model providers and GitHub. It listens on localhost by default. Only open it to a network
> you trust, and never to the Internet.

## Quick start

You need Docker with Compose, on Linux arm64 or x86-64.

```sh
git clone https://github.com/rcarmo/pi-roam-sandbox
cd pi-roam-sandbox
docker compose up -d --build
```

Open **<https://localhost:8799/local-login>**, accept the self-signed certificate, and add a model provider.

Use `/local-login` the first time in each browser. After that, <https://localhost:8799/> stays signed in.

## What's inside

- Pi Roam, from its official installer
- build-essential, git and the OpenSSH client
- Homebrew, GitHub CLI (`gh`), Node.js, npm and Bun
- Chromium, with its sandbox working, so agents can use a browser without `--no-sandbox`
- passwordless `sudo` for the `pi` user, so agents can install packages
