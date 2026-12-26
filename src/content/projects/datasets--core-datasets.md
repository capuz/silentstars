---
repo: "datasets/core-datasets"
name: "core-datasets"
description: "DataHub.io awesome datasets - curated collections of high quality dataset organized by topic"
readmeQualityOk: true
url: "https://github.com/datasets/core-datasets"
homepage: "https://datahub.io/awesome"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 59
forks: 13
openIssues: 0
closedIssues: 5
watchers: 9
contributors: 26
recentReleases: 0
createdAt: "2017-12-13T10:33:08Z"
lastCommitAt: "2026-12-26T20:17:34Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 100
undervaluedScore: 32
maintainers: ["rufuspollock"]
openGraphImageUrl: "https://opengraph.githubassets.com/315e2c2df0aa800ab3c0a403aadaab3a2ecdaadf31ebdf93d21465b84f03f2f0/datasets/core-datasets"
---

The first 74 datasets of DataHub's Core collection, as listed in 2017 and 2018. Kept for reference and no longer updated: Core now holds many more, all at [datahub.io/core](https://datahub.io/core).

## Registry

`core-list.csv` has one row per dataset: its name, its GitHub address, how often it was updated, and whether it passed the checks run at the time. To propose a dataset today, open an issue in the [Commons](https://github.com/datasets/commons/issues).

## Core Dataset Tools

### Installation

``` 
$ npm install
```

### Usage

* Environmental variables

`DOMAIN` - testing or production environment. For example: https://datahub.io
`TYPE` - type of dataset. For example: examples or core

```
node index.js [COMMAND] [PATH]

# PATH - path to csv file
```

#### Clone datasets

To clone all core datasets run the following command:

`node index.js clone [PATH]`

It will clone all core datasets into following directory: `data/${pkg_name}`

#### Check datasets

To check all core datasets run the following command:

`node index.js check [PATH]`

It will validate metadata and data according to the latest spec.
