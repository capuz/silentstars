---
repo: "kausaltech/kausal-watch-ui"
name: "kausal-watch-ui"
description: "The public UI for the Kausal Watch platform"
readmeQualityOk: true
url: "https://github.com/kausaltech/kausal-watch-ui"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 7
forks: 6
openIssues: 0
closedIssues: 42
watchers: 4
contributors: 15
recentReleases: 0
createdAt: "2020-04-22T19:39:54Z"
lastCommitAt: "2026-12-18T09:01:21Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 85
maintainers: ["terotik", "juyrjola", "bbliem"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c9bdcb206bf3df1cf47f432ab659343dfc2e51fd7652508cb1946e4419e7b35/kausaltech/kausal-watch-ui"
---

# Kausal Watch Action Plan Monitoring UI

React UI for browsing and visualizing action plans. Built using [Next.js](https://nextjs.org).

- Displays data from [Kausal Watch API](https://github.com/kausaltech/kausal-watch)

## Development

### Prerequisites

- [Node.js](https://nodejs.org/) 24.x

### Initial setup and subsequent updates

0. When cloning the repo, you should pass `--recurse-submodules` to the `git clone` invocation to ensure you also
   get the `kausal_common` submodule checked out. If you have a pre-existing clone, you can update the submodule with:

```bash
git submodule update --init
```

1. Install nvm if you don't have it yet.
2. Activate the right node version (you can do all steps from 2 to 5 to make sure that the update does not fail).

```bash
nvm use
```

3. Make sure the package manager version is controlled with corepack:

```bash
corepack enable
```

4. If you need access to the Kausal private themes:
