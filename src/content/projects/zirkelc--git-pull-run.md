---
repo: "zirkelc/git-pull-run"
name: "git-pull-run"
description: "Automatically run npm install on git pull if the package.json was changed"
readmeQualityOk: true
url: "https://github.com/zirkelc/git-pull-run"
homepage: "https://www.npmjs.com/package/git-pull-run"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 18
forks: 0
openIssues: 1
closedIssues: 9
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2021-12-29T11:00:45Z"
lastCommitAt: "2026-11-30T19:27:58Z"
lastReleaseAt: "2026-08-04T13:35:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 66
maintainers: ["renovate[bot]", "nemchik"]
openGraphImageUrl: "https://opengraph.githubassets.com/02189363c5031c8b276f141edec4fada57f69d9dcc1d60c3e60b33837eafd6ac/zirkelc/git-pull-run"
---

# Run Commands on Changes after Git Pull

Automatically run commands like **npm install** when fetching changes from git, but only if certain files have changed.

## How It Works

Git invokes the [`post-merge`](https://git-scm.com/docs/githooks#_post_merge) hook after a `git pull` was done a local repository. This package will then run `git diff-tree` to get a list of changed files. Each changed file is being matched against the specified pattern and in case of a match, the specified command or script will be executed.

For more information, please refer to my post: [Automatically Install NPM Dependencies on Git Pull](https://dev.to/zirkelc/automatically-install-npm-dependencies-on-git-pull-bg0)

## Install

```sh
npm install --save-dev git-pull-run
```

This package should be executed as a [`post-merge`](https://git-scm.com/docs/githooks#_post_merge) git hook.
