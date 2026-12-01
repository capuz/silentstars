---
repo: "Kong/developer.konghq.com"
name: "developer.konghq.com"
description: "🦍 Source code for developer.konghq.com website."
readmeQualityOk: true
url: "https://github.com/Kong/developer.konghq.com"
homepage: "https://developer.konghq.com"
language: "Ruby"
languages: ["Ruby", "JavaScript"]
languagePcts: [52, 28]
stars: 27
forks: 138
openIssues: 450
closedIssues: 2493
watchers: 63
contributors: 190
recentReleases: 0
createdAt: "2024-04-24T09:48:32Z"
lastCommitAt: "2026-12-01T21:09:54Z"
status: "watched"
tags: ["needs_contributors", "hidden_gem", "community_watch", "fork_magnet"]
healthScore: 96
undervaluedScore: 58
maintainers: ["kong-documentation-app[bot]", "fabianrbz", "Guaris"]
openGraphImageUrl: "https://opengraph.githubassets.com/15d1138a7641896ffe0ce06f166dbb7b848cd789dd0059aad6e0cd8dc2ee25f4/Kong/developer.konghq.com"
---

# developer.konghq.com

🦍 Source code for developer.konghq.com website.

## Prerequisites

- [mise](https://mise.jdx.dev/getting-started.html).
    - Optionally configure your shell to [activate mise](https://mise.jdx.dev/getting-started.html#activate-mise) automatically.
    - You may need to run `mise trust` when first opening a new repository.
- [libyaml](https://github.com/yaml/libyaml).

## Run Locally

```bash
# Install dependencies
make install

# Create local .env file
# OAS Pages require VITE_PORTAL_API_URL to be set in your current environment, it should match the Kong supplied portal URL
cp .env.example .env

# Build the site and watch for changes 
make run
```

Once you see the `Server now ready on …` message, the docs site is available at [http://localhost:8888](http://localhost:8888). The entry URL is also written to `tmp/dev-url`.

> Note: By default, some page generation is skipped for performance reasons. To generate the entire site locally, go to `jekyll-dev.yml` in the root of the repo and comment out the entire `skip` section.
