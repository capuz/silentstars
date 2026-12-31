---
repo: "SanderElias/Samples"
name: "Samples"
description: "This is my repo where I do quick experiments and samples."
readmeQualityOk: true
url: "https://github.com/SanderElias/Samples"
homepage: "https://stackblitz.com/github/SanderElias/Samples"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
stars: 79
forks: 15
openIssues: 4
closedIssues: 4
watchers: 4
contributors: 8
recentReleases: 0
createdAt: "2018-12-13T06:30:42Z"
lastCommitAt: "2026-12-31T10:34:51Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 77
undervaluedScore: 45
maintainers: ["SanderElias", "Sander-Elias", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4350802cf51d03f2b47c45bc4bc1766a47f241b023a8c53c66092d657292d0a/SanderElias/Samples"
discussionCount: 2
---

# Sanders Samples project

This is my mono-repo where I do quick experiments and samples. Also, this is where I keep my public libraries. Usually this is kept on the latest versions off all packages, and the source in here is experimental. Also it's only targeting evergreen browsers.
Code is provided as-is, and there are no guaranties.

wI'm using `pnpm` in this repo.

## first step

The samples use some of my personal libraries, those are also in this mono-repo, and you need to build them before the sample will work
you can do so by running:

```bash
pnpm build.lib
```

## Development server

Run `pnpm run start` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

If you have any questions or remarks, feel free to contact me.

## Wireit (task orchestration) 🔁

This repository uses **Wireit** (see the `wireit` section in `package.json`) to orchestrate scripts such as `start`, `build.lib`, `ntest`, and `compileTest`.
