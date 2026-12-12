---
repo: "sepal-app/sepal"
name: "sepal"
description: "A plant collection manager web app"
readmeQualityOk: true
url: "https://github.com/sepal-app/sepal"
homepage: "https://sepal.app"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [95]
topics: ["botanical", "garden", "gardening", "plants", "arboretum", "botany", "herbarium", "trees"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 22
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-08-07T12:23:52Z"
lastCommitAt: "2026-12-12T18:44:07Z"
lastReleaseAt: "2026-09-05T16:35:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 80
maintainers: ["brettatoms"]
openGraphImageUrl: "https://opengraph.githubassets.com/923caaff134b7740caafcdd62b29ba9161af620f5bbc042c3dc587e2c72debff/sepal-app/sepal"
fundingLinks: ["GITHUB:https://github.com/brettatoms"]
discussionCount: 0
---

# Sepal

A botanical collection management system for managing plant accessions,
materials, locations, and taxonomic data. Integrates with the [World Flora
Online](https://www.worldfloraonline.org/) Plantlist for taxonomy reference.

## Features

- Plant accession tracking
- Material management
- Location management
- Taxonomic data with WFO Plantlist integration
- Media attachments
- Full-text search

## Running Sepal

Sepal is one process backed by one SQLite database. It provisions that database
on first start, applies pending migrations, and walks you through a setup wizard
that creates the first admin user and downloads the taxon data. `SEPAL_SECRET` is
the only variable you have to set.

### Docker

`projects/app/Dockerfile` builds the whole thing — frontend assets, uberjar and a
runtime image carrying SpatiaLite.

```bash
docker build -f projects/app/Dockerfile -t sepal .
docker run -d -p 3000:3000 \
    -e SEPAL_SECRET="$(openssl rand -hex 16)" \
    -v sepal-data:/root/.local/share/Sepal \
    sepal
```

Then open `http://localhost:3000` and follow the setup wizard.
