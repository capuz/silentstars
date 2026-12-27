---
repo: "nineinchnick/trino-git"
name: "trino-git"
description: "A Trino connector to access git repository contents"
readmeQualityOk: true
url: "https://github.com/nineinchnick/trino-git"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["hacktoberfest", "sql", "git", "trino-plugin"]
stars: 20
forks: 6
openIssues: 7
closedIssues: 46
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2020-12-31T14:15:35Z"
lastCommitAt: "2026-12-27T14:43:14Z"
lastReleaseAt: "2021-12-29T12:42:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 65
maintainers: ["nineinchnick", "dependabot[bot]", "findepi"]
openGraphImageUrl: "https://opengraph.githubassets.com/bbe6fd22d8d6e36aa44dbb6ad333e4afb155ffdabcbeb47b78345161b7491fa3/nineinchnick/trino-git"
---

Trino git Connector
===================

This is a [Trino](https://trino.io/) connector to access git repos. Please keep in mind that this is not production ready and it was created for tests.

# Quick Start

To run a Docker container with the connector and the latest release, run the following:

```bash
VERSION=$(curl -fsSL https://api.github.com/repos/nineinchnick/trino-git/releases/latest | sed -n 's/.*"tag_name": *"v\([^"]*\)".*/\1/p')
docker run \
  -d \
  --name trino-git \
  -e REPO_URL=https://github.com/nineinchnick/trino-rest.git \
  -p 8080:8080 \
  nineinchnick/trino-git:$VERSION
```

The image has a `git` catalog that reads the repo from `REPO_URL`.
Then connect to it with the Trino CLI that is included in the image:

```bash
docker exec -it trino-git trino --catalog git --schema default
```

You can also use any other SQL client to connect to Trino running at http://localhost:8080.

# Usage

Download the ZIP package of the [latest release](https://github.com/nineinchnick/trino-git/releases/latest),
unzip it, and copy the `trino-git-<version>` directory as `plugin/git` on every node in your Trino cluster:
