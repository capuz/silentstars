---
repo: "FusionAuth/fusionauth-site"
name: "fusionauth-site"
description: "FusionAuth's Documentation, Articles, Blog, and in-browser Dev Tools"
readmeQualityOk: true
url: "https://github.com/FusionAuth/fusionauth-site"
homepage: "https://fusionauth.io/docs/"
language: "MDX"
languages: ["MDX"]
languagePcts: [75]
topics: ["fusionauth", "docs", "api-documentation", "astro", "mdx"]
stars: 58
forks: 61
openIssues: 97
closedIssues: 399
watchers: 16
contributors: 95
recentReleases: 0
createdAt: "2018-09-02T14:47:21Z"
lastCommitAt: "2026-12-01T22:56:01Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 60
maintainers: ["nathan-contino", "LewisDwyer", "andrewhatfield"]
openGraphImageUrl: "https://opengraph.githubassets.com/57c0cd103b299922b10ce68779c576227c7836db676d2e5d696b20c4a33440cb/FusionAuth/fusionauth-site"
---

# FusionAuth Documentation

Despite the name, this repo only contains the FusionAuth documentation, articles, developer tools, and blog. We manage the root `fusionauth.io` site via Webflow CRM.

This content is hosted in the following sub-directories of `fusionauth.io`:

- [https://fusionauth.io/docs](https://fusionauth.io/docs)
- [https://fusionauth.io/blog](https://fusionauth.io/blog)
- [https://fusionauth.io/articles](https://fusionauth.io/articles)

The FusionAuth site is open source. Found a bug, an issue, or a typo in our docs? File an issue or submit a pull request.

## Build

To preview the site locally:

1. Navigate into the `astro` directory, where the docs site lives:

   ```console
   cd astro
   ```

1. Install dependencies:

   ```console
   npm ci
   ```

1. Run a local development instance of the site in just a few seconds:

   ```console
   npm run dev
   ```

   To view the site, use the link displayed at the end of build output.
   This development instance automatically rebuilds as you modify local files.
   Some parts of the site, including site search, won't run on the development instance. To preview those, try a full site build.

To run a full site build:
