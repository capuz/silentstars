---
repo: "ioBroker/create-adapter"
name: "create-adapter"
description: "Command line utility to create customized ioBroker adapters"
readmeQualityOk: true
url: "https://github.com/ioBroker/create-adapter"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
topics: ["iobroker", "development", "adapter", "hacktoberfest"]
stars: 53
forks: 28
openIssues: 53
closedIssues: 300
watchers: 8
contributors: 18
recentReleases: 0
createdAt: "2018-11-29T12:42:06Z"
lastCommitAt: "2026-12-14T09:55:11Z"
lastReleaseAt: "2021-03-09T21:07:57Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 77
undervaluedScore: 41
maintainers: ["GermanBluefox", "dependabot[bot]", "mcm1957"]
openGraphImageUrl: "https://opengraph.githubassets.com/42502c10cb8e76ff0456be078710b68ab204b47af27921cf96cac97ecb541383/ioBroker/create-adapter"
---

# <img src="https://raw.githubusercontent.com/ioBroker/create-adapter/HEAD/adapter-creator.png" width="48" height="48" style="vertical-align: middle" />&nbsp;<span style="vertical-align: middle">ioBroker adapter creator</span>

Command line utility to quickly create a new adapter or VIS widget for [ioBroker](https://github.com/ioBroker):

[

](https://www.npmjs.com/package/@iobroker/create-adapter)

[

](https://github.com/ioBroker/create-adapter/blob/HEAD/CHANGELOG.md)

## Prerequisites

Any computer with Node.js in version 22 or higher and npm 10 or higher. Note that the created adapters or ioBroker itself may have different requirements.

## Usage

This tool is not supposed to be installed. Instead, run the most recent version using

```
npx @iobroker/create-adapter@latest [options]
```

in the directory where the directory of your project should be created. You don't need to create the adapter/widget directory, because it will be created for you.
**WARNING:** If the path contains a space, this [won't work](https://github.com/npm/npx/issues/14).

After a short while, you will be asked a few questions. Afterwards all the necessary files will be created for you.
