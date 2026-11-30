---
repo: "fallow-rs/docs"
name: "docs"
description: "Documentation for fallow, codebase intelligence for TypeScript and JavaScript. Published at fallow.tools/docs."
readmeQualityOk: true
url: "https://github.com/fallow-rs/docs"
homepage: "https://fallow.tools/docs/"
language: "MDX"
languages: ["MDX"]
languagePcts: [88]
topics: ["dead-code", "documentation", "javascript", "mintlify", "typescript", "fallow", "codebase-intelligence", "runtime-intelligence"]
stars: 11
forks: 5
openIssues: 8
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-20T08:21:32Z"
lastCommitAt: "2026-11-30T15:15:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 58
maintainers: ["BartWaardenburg", "1abdala"]
openGraphImageUrl: "https://opengraph.githubassets.com/27c02a3d2ecbc26779348b41e5de0e5ec968dcf22c9cd76d8eed731da0b375be/fallow-rs/docs"
---

This repository is the canonical source for the public fallow user
documentation at [fallow.tools/docs](https://fallow.tools/docs/).
[PUBLICATION.md](https://github.com/fallow-rs/docs/blob/HEAD/PUBLICATION.md) defines what content can be public, where
artifacts come from, and how synchronization works.

## Structure

The directory of a page sets its page type, for example `concepts/`,
`analysis/`, `guides/` or `cli/`. The complete placement map is in
[CONTRIBUTING.md](https://github.com/fallow-rs/docs/blob/HEAD/CONTRIBUTING.md#content-placement). `docs.json` is the source
of truth for navigation order.

## Contributing

Edit any `.mdx` file and open a pull request against `main`. The fallow.tools
site renders the pages from a pinned commit of this repository, so a merged
change goes live when the site updates its pin. The old host,
`docs.fallow.tools`, redirects to [fallow.tools/docs](https://fallow.tools/docs/).
[CONTRIBUTING.md](https://github.com/fallow-rs/docs/blob/HEAD/CONTRIBUTING.md) explains the checks to run before you push.
