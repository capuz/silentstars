---
repo: "kindlingai/recipes"
name: "recipes"
description: "Local AI recipes, by Kindling AI"
readmeQualityOk: true
url: "https://github.com/kindlingai/recipes"
homepage: "https://www.kindlingai.dev"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 31
forks: 6
openIssues: 5
closedIssues: 13
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2026-11-25T17:31:30Z"
lastCommitAt: "2026-12-15T09:54:07Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 42
maintainers: ["kindling-release-bot[bot]", "bertholomus", "coffee-the-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/68f72a69bcdd1b51a2e9aa59eeeec0368454e9a348e273fe525429c8d35587cd/kindlingai/recipes"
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
