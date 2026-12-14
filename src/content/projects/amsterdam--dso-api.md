---
repo: "Amsterdam/dso-api"
name: "dso-api"
description: "Een generieke API voor het ontsluiten van gegevens, volgens DSO (Digitaal stelsel Omgevingswet)"
readmeQualityOk: true
url: "https://github.com/Amsterdam/dso-api"
homepage: "https://api.data.amsterdam.nl/v1/"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["amsterdam-schema", "django", "dso", "digitaal-stelsel-omgevingswet", "django-rest-framework", "team-datadiensten"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 2
watchers: 12
contributors: 30
recentReleases: 0
createdAt: "2020-01-21T09:27:57Z"
lastCommitAt: "2026-12-14T09:50:30Z"
status: "watched"
tags: ["hidden_gem", "legacy_hero", "community_watch"]
healthScore: 99
undervaluedScore: 76
maintainers: ["lotte-amsterdam", "pstokkink", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/32a99444c88df845ed8a06358d84edd868e04ff9c8714542e662e7576c25ff44/Amsterdam/dso-api"
---

# DSO API

A new generic API that exposes datasets.
It uses the "Amsterdam Schema" to define the datasets,
and exposes these in a DSO (Digitaal Stelsel Omgevingswet) compatible API.
Part of that means that the API follows the HAL-JSON style.

# Requirements

* Python >= 3.14
* [uv](https://docs.astral.sh/uv/getting-started/installation/)
* Recommended: Docker/Docker Compose

# Installation

## Using Docker Compose (recommended for development)

Run docker compose:
```
    docker compose up
```

Navigate to `localhost:8050`. PostgreSQL is available on host port `5450`.
The debug override exposes debugpy on host port `8051`; the OpenAPI test
override exposes its schema server on host port `8052`.

The Dockerfile and build context are at the repository root. To build the
production image directly, run `docker build -t dso-api .` from there.
Python project metadata and the uv lockfile are also at the repository root;
application code remains in `src/`.

By default a collection of example datasets is loaded, and a local database is setup and initialized.
This behaviour can be changed with environment variables as described below.
