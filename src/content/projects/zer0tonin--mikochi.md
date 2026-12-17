---
repo: "zer0tonin/Mikochi"
name: "Mikochi"
description: "A minimalist file manager with streaming capabilities"
readmeQualityOk: true
url: "https://github.com/zer0tonin/Mikochi"
language: "JavaScript"
languages: ["JavaScript", "Go"]
languagePcts: [42, 37]
topics: ["file-manager", "go", "preact", "self-hosted"]
stars: 386
forks: 17
openIssues: 5
closedIssues: 28
watchers: 6
contributors: 6
recentReleases: 0
createdAt: "2023-01-10T17:35:44Z"
lastCommitAt: "2026-12-17T11:22:11Z"
lastReleaseAt: "2023-11-13T14:44:24Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 94
undervaluedScore: 36
maintainers: ["zer0tonin"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/587412415/e0815b25-d2cb-4f13-a5d2-d2e5349728fe"
---

# 🌱 Mikochi: a minimalist remote file browser

Mikochi is a remote file browser for your self-hosted server or NAS.
It allows you to browse remote folders, upload, delete, rename and download files.
You can also use it to generate streaming links which can be played using VLC or mpv

## Features

* Browse files on you remote server
* Fuzzy search
* Upload new files and create folders
* Rename and delete files
* Download files and directories (in .tar.gz)
* Stream files to VLC/MPV
* Lightweight web interface built in Preact
* High-performance server built in Go/Gin

## Getting started

### Docker

Launch the app using [docker](https://hub.docker.com/r/zer0tonin/mikochi):

```sh
docker run \
-p 8080:8080 -v $(PWD)/data:/data \
-e DATA_DIR="/data" -e USERNAME=zer0tonin \
-e PASSWORD=horsebatterysomething zer0tonin/mikochi:latest
```

You'll find a complete tutorial on installing Mikochi securely with Docker and Traefik [here](https://alicegg.tech/2024/01/04/mikochi-tutorial).

### Kubernetes

For Kubernetes users, Mikochi is installable using a [helm chart](https://artifacthub.io/packages/helm/zer0tonin/mikochi):
