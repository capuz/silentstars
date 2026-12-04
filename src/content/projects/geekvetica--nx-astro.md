---
repo: "Geekvetica/nx-astro"
name: "nx-astro"
description: "Plugin for NX to integrate Astro projects."
readmeQualityOk: true
url: "https://github.com/Geekvetica/nx-astro"
homepage: "https://nx-astro.geekveti.ca"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
stars: 5
forks: 2
openIssues: 8
closedIssues: 20
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-10-12T19:29:29Z"
lastCommitAt: "2026-12-04T19:58:23Z"
lastReleaseAt: "2025-10-18T19:10:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 85
maintainers: ["pwojciechowski"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a00bdcb908554f72992d53157df1fe0037364b706098a32ee5eee8212d6ab87/Geekvetica/nx-astro"
discussionCount: 0
---

# nx-astro

An Nx plugin for [Astro](https://astro.build) that provides generators and executors for seamless integration of Astro applications in Nx monorepos.

**Documentation:** [nx-astro.geekveti.ca](https://nx-astro.geekveti.ca)

## Features

- **Init Generator**: Register the plugin in `nx.json` and install Astro
- **Application Generator**: Scaffold a new Astro application from the `minimal` template
- **Component Generator**: Add `.astro` components to an existing Astro project
- **Import Generator**: Import existing Astro projects into your Nx workspace
  - **Automatic `outDir` Configuration**: Imported projects are automatically configured to output builds to the correct Nx workspace location
  - **Smart Dependency Extraction**: All dependencies from source projects are merged into workspace root
  - **Keeps Your Source Layout**: Copies `src/`, `public/` and the Astro config as they are; `tsconfig.json` and `package.json` are replaced by generated files
- **Build Executor**: Build Astro sites with Nx caching
- **Dev Server Executor**: Run Astro dev server with hot reload
- **Preview Executor**: Preview production builds locally
- **Sync Executor**: Generate Astro…
