---
repo: "undead404/koreni"
name: "koreni"
description: "Heterogenous genealogical indexes' search web app."
readmeQualityOk: true
url: "https://github.com/undead404/koreni"
homepage: "https://koreni.org.ua"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["genealogical-data", "genealogy"]
stars: 10
forks: 3
openIssues: 14
closedIssues: 99
watchers: 1
contributors: 27
recentReleases: 0
createdAt: "2025-03-02T16:05:05Z"
lastCommitAt: "2026-12-15T09:38:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 78
maintainers: ["undead404", "dependabot[bot]", "nemirovayuliia-lab"]
openGraphImageUrl: "https://opengraph.githubassets.com/5901eef433c7c2104bee39c0ddbee68a1f9b9f04d4f27a2a4250fa302d64e641/undead404/koreni"
discussionCount: 3
---

# Koreni

A project aimed to provide full-text search through ambiguous indexations of Ukrainian genealogical documents collected from volunteers.

For data integration see [API docs](https://github.com/undead404/koreni/blob/HEAD/src/server/README.md).

## License

Koreni's genealogical [data folder](https://github.com/undead404/koreni/blob/HEAD/data) is licensed under [ODbL license](https://github.com/undead404/koreni/blob/HEAD/LICENSE.md).

Original technical blog posts in [data/blog](https://github.com/undead404/koreni/blob/HEAD/data/blog) are licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

All other contents (the code and everything else) in this repository is licensed under the [MIT license](https://github.com/undead404/koreni/blob/HEAD/LICENSE-CODE.txt).

## Development setup

### Prerequisites

1. NodeJS 22
2. Yarn
3. Docker

```sh
yarn
yarn docker:typesense:start # If you want to use TypeSense search
yarn typesense:populate # This takes substantial time
cd ./src/server && yarn db:init && cd ../..
cp ./.env.example ./.env
cp ./src/server/.env.example ./src/server/.env
```
