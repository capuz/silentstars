---
repo: "containerbase/base"
name: "base"
description: "The containerbase project's base image source"
readmeQualityOk: true
url: "https://github.com/containerbase/base"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["docker", "docker-image", "renovate", "containerbase"]
stars: 62
forks: 66
openIssues: 90
closedIssues: 238
watchers: 2
contributors: 47
recentReleases: 0
createdAt: "2021-03-22T06:10:42Z"
lastCommitAt: "2026-12-08T16:09:30Z"
lastReleaseAt: "2021-05-17T16:21:27Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 94
undervaluedScore: 59
maintainers: ["renovate[bot]", "viceice"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf69cae32fe9fbdbac474cd9c6b9a5fbfc8e42630db8ff0d3a2db3b4e871477e/containerbase/base"
discussionCount: 19
---

# containerbase base

This repository is the source for the Docker images [`containerbase/base`](https://hub.docker.com/r/containerbase/base) and `ghcr.io/containerbase/base`.
The commits to the `main` branch are automatically built and published.

## Local development

Install a recent version of:

- [Docker](https://www.docker.com)
- the [`buildx`](https://github.com/docker/buildx) plugin

Node.js, pnpm and the workflow linters are pinned in [`mise.toml`](https://github.com/containerbase/base/blob/HEAD/mise.toml), so [`mise`](https://mise.jdx.dev) users can install them and then the dependencies with:

```console
> mise install
> pnpm install --frozen-lockfile
```

Without mise, install Node.js and pnpm yourself and run only `pnpm install --frozen-lockfile`.

You must first build the CLI, before you build the Docker images.

```console
> pnpm build
```

### Base image

If you make changes to the [`src`](https://github.com/containerbase/base/blob/HEAD/src/) folder or the [`Dockerfile`](https://github.com/containerbase/base/blob/HEAD/Dockerfile), you must:

1. run `pnpm build`
1. rebuild the `containerbase/base` image

```sh
pnpm build
docker buildx bake
```
