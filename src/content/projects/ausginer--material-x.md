---
repo: "ausginer/material-x"
name: "material-x"
description: "Material 3 Expressive implementation for web"
readmeQualityOk: true
url: "https://github.com/ausginer/material-x"
homepage: "https://ausginer.github.io/material-x/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [76]
stars: 6
forks: 0
openIssues: 86
closedIssues: 261
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-07-11T16:25:36Z"
lastCommitAt: "2026-12-13T02:42:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 79
maintainers: ["Lodin"]
openGraphImageUrl: "https://opengraph.githubassets.com/e19c0d95b03a76c32f03a9032c1588552a8a9638fd7df2fb0526aebac18b145f/ausginer/material-x"
postedAt: "2026-12-07T14:13:59.888Z"
---

# material-x monorepo

This repository contains four packages:

| Package | Description |
| --- | --- |
| [`@ydinjs/core`](https://github.com/ausginer/material-x/blob/HEAD/packages/core) | Framework-agnostic Web Components foundation, including the interim traits API |
| [`@ydinjs/tproc`](https://github.com/ausginer/material-x/blob/HEAD/packages/tproc) | Private Material token processor used during builds and tests |
| [`@ydinjs/vite-traits-plugin`](https://github.com/ausginer/material-x/blob/HEAD/packages/vite-traits-plugin) | Vite/Rolldown build step that every trait composition requires |
| [`@ydinjs/vite-custom-element-assets`](https://github.com/ausginer/material-x/blob/HEAD/packages/vite-custom-element-assets) | Private Vite plugins for custom-element CSS and HTML assets |
| [`@ydinjs/material-x`](https://github.com/ausginer/material-x/blob/HEAD/packages/material-x) | Material Design 3 component library |

## Development

Node.js `>=24` is required.

```bash
aube install
aube run build       # build all packages
aube run typecheck   # type-check all packages
aube run test        # run all tests
aube run docs:dev    # start Storybook locally
```

## License

Apache-2.0
