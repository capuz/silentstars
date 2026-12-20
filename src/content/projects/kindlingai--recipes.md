---
repo: "kindlingai/recipes"
name: "recipes"
description: "Local AI recipes, by Kindling AI"
readmeQualityOk: true
url: "https://github.com/kindlingai/recipes"
homepage: "https://www.kindlingai.dev"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 32
forks: 7
openIssues: 5
closedIssues: 13
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-11-25T17:31:30Z"
lastCommitAt: "2026-12-20T14:56:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 42
maintainers: ["kindling-release-bot[bot]", "bertholomus"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea9e46e33436e36469a3a7340cb31c4facb84c2f32c46d1d7c911e2fe07aff91/kindlingai/recipes"
---

# Kindling recipes

Launch recipes for serving large models on DGX Spark (GB10) boxes and single GPUs: each one pins an engine, a
checkpoint and the settings we measured, with the numbers in its `kindling.json`. The tables below and the cards on
[kindlingai.dev](https://www.kindlingai.dev) are both generated from those files.

## Run a recipe

```bash
npx @kindlingai/recipe glm-5.3-exlr8-3x-spark    # writes ./glm-5.3-exlr8-3x-spark with only that recipe, .env ready to edit
npx @kindlingai/recipe --list                     # every recipe id
```

Then follow the recipe's own README (usually: edit `.env`, `docker compose up -d`). A native Tessera recipe may hold only `recipe.toml` and `kindling.json`; run it with `tesserax --recipe <dir>`. `--history` also brings the
recipe's git history (the folder's commits only); `npx @kindlingai/recipe --help` has the rest.

Without Node, a sparse clone fetches one folder:

```bash
git clone --filter=blob:none --sparse https://github.com/kindlingai/recipes && cd recipes
git sparse-checkout set glm-5.3/dgx-spark/3x/exlr8-gr8 && cd glm-5.3/dgx-spark/3x/exlr8-gr8
```
