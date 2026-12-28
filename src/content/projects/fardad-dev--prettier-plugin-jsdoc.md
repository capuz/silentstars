---
repo: "fardad-dev/prettier-plugin-jsdoc"
name: "prettier-plugin-jsdoc"
description: "A Prettier plugin to format JSDoc comments."
readmeQualityOk: true
url: "https://github.com/fardad-dev/prettier-plugin-jsdoc"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [78, 22]
stars: 277
forks: 45
openIssues: 12
closedIssues: 161
watchers: 1
contributors: 40
recentReleases: 0
createdAt: "2020-04-05T12:28:22Z"
lastCommitAt: "2026-12-28T14:43:25Z"
lastReleaseAt: "2023-07-19T11:32:02Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 92
undervaluedScore: 39
maintainers: ["dependabot[bot]", "tamdt131005", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1beacddfd615545ac88741cf3576910d2d94bf56cccc7967e2fde7dd78d4a842/fardad-dev/prettier-plugin-jsdoc"
discussionCount: 7
---

# prettier-plugin-jsdoc

Prettier plugin for formatting comment blocks and converting to a standard.
Match with Visual Studio Code and other IDEs that support JSDoc and comments as Markdown.

Many good examples of how this plugin works are in the [`/tests`](https://github.com/fardad-dev/prettier-plugin-jsdoc/blob/HEAD/tests) directory.
Compare tests and their [snapshots](https://github.com/fardad-dev/prettier-plugin-jsdoc/blob/HEAD/tests//__snapshots__).

Configured with best practices of JSDoc style guides.

## Contents

- [Installation](#installation)
- [Configuration](#configuration)
- [Ignore](#ignore)
- [Examples](#examples)
- [Options](#options)
- [Supported Prettier versions](#supported-prettier-versions)
- [Contributing](#contributing)
- [Links](#links)
- [Acknowledge](#acknowledge)

## Installation

1. [Install](https://prettier.io/docs/en/install.html) and [configure](https://prettier.io/docs/en/configuration) Prettier
2. Install `prettier-plugin-jsdoc`:

```sh
npm install prettier-plugin-jsdoc --save-dev
```

```sh
yarn add prettier-plugin-jsdoc --dev
```

## Configuration

Add `prettier-plugin-jsdoc` to your `plugins` list.
