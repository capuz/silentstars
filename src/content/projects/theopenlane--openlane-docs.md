---
repo: "theopenlane/openlane-docs"
name: "openlane-docs"
description: "Documentation for the Openlane product suite"
readmeQualityOk: true
url: "https://github.com/theopenlane/openlane-docs"
homepage: "https://docs.theopenlane.io"
language: "MDX"
languages: ["MDX"]
languagePcts: [82]
topics: ["docs", "documentation", "hacktoberfest", "openlane", "compliance", "compliance-documents", "soc2", "iso27001", "grc", "gdpr"]
stars: 5
forks: 4
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2024-12-23T21:35:34Z"
lastCommitAt: "2026-12-11T19:00:06Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 91
maintainers: ["golanglemonade", "matoszz", "theopenlane-bender"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f2e0a651d5d87ca4fd023bac7a94003acf001edf9e0d0de94691e42f0289b83/theopenlane/openlane-docs"
---

# Openlane Documentation

This repo holds the markdown files and associated configurations for the [Openlane product documentation](https://docs.theopenlane.io).

## Developing

Setup [Taskfile](https://taskfile.dev/installation/) by following the instructions and using one of the various convenient package managers or installation scripts. After installation,
you can then simply run `task install` to load the associated dependencies. NOTE: the taskfile automation does not install anything related to `npm`, `yarn`, `npx` - we assume these are
in place already.

After installing the needed dependencies, you can run `task dev` to bring up a local docusaurus instance which you'll be able to view in your browser at `http://localhost:8000/`.

### Guidance

When creating new documentation there is very likely a section which already exists that the docs should fit into, try and find it first. If you believe you need to create a new section,
be certain to follow the documented [style guide](https://github.com/theopenlane/openlane-docs/blob/HEAD/docs/docs/developers/contributing/styleguide.mdx) as well as ensuring:
