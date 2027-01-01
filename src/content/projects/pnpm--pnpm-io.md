---
repo: "pnpm/pnpm.io"
name: "pnpm.io"
description: "pnpm's website"
readmeQualityOk: true
url: "https://github.com/pnpm/pnpm.io"
homepage: "https://pnpm.io"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 314
forks: 714
openIssues: 71
closedIssues: 78
watchers: 10
contributors: 357
recentReleases: 0
createdAt: "2017-01-23T20:41:09Z"
lastCommitAt: "2027-01-01T11:38:48Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 87
undervaluedScore: 44
maintainers: ["zkochan", "github-actions[bot]", "PRIMITIFA"]
openGraphImageUrl: "https://opengraph.githubassets.com/6bd629287f583f002730b6a3b1b4a14d8595e710680e583a6b8f3ff38d0fb5b2/pnpm/pnpm.io"
---

# pnpm.io

The blog (`blog/`), website application, translations, and deployment live here.
The v11, v12, and v13 documentation is edited in pnpm/pnpm, on the branch of
each release line, and registry documentation in [pnpr/docs](https://github.com/pnpm/pnpm/tree/main/pnpr/docs).
`scripts/docs-sources.mjs` maps each line to its source directory.
The `docs/`, `versioned_docs/version-11.x/`, `versioned_docs/version-13.x/`, and `pnpr-docs/` trees, their
sidebars, and their `static/docs-assets/` files here are generated publication copies. Do not edit
those copies directly. V10, archived versions, and the blog are still
edited here. "Edit this page" points to the repository that owns each page.

The site is made of the components in the [pnpm.website](https://bit.cloud/pnpm/website)
scope on Bit Cloud, installed as npm packages and built with Vite:
`@pnpm/website.pnpm-website` is the app, and the Vite plugin of
`@pnpm/website.docs.docs-builder` turns the Markdown into the pages of every
version and locale (see [vite.config.mjs](https://github.com/pnpm/pnpm.io/blob/HEAD/vite.config.mjs)).

## Testing locally

```
pnpm install
pnpm dev
```
