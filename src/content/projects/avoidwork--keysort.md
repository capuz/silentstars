---
repo: "avoidwork/keysort"
name: "keysort"
description: "Sorts an Array of Objects with SQL ORDER BY clause syntax"
readmeQualityOk: true
url: "https://github.com/avoidwork/keysort"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 11
forks: 1
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2013-08-28T11:59:01Z"
lastCommitAt: "2026-12-18T22:17:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 97
undervaluedScore: 69
maintainers: ["dependabot[bot]", "avoidwork"]
openGraphImageUrl: "https://opengraph.githubassets.com/c56637179727f77ca6d10f1509823db586f2e9a13d1dcdd16bf49d1e44313808/avoidwork/keysort"
fundingLinks: ["GITHUB:https://github.com/avoidwork"]
---

# keysort

Sorts an Array of Objects with SQL ORDER BY clause syntax.

## Using the module

```javascript
import {keysort} from "keysort";
const arr = [{abc: 123124, xyz: 5}, {abc: 123124, xyz: 6}, {abc: 2, xyz: 5}];

keysort(arr, "abc, xyz"); // [{abc: 2, xyz: 5}, {abc: 123124, xyz: 5}, {abc: 123124, xyz: 6}];
keysort(arr, "abc, xyz desc"); // [{abc: 2, xyz: 5}, {abc: 123124, xyz: 6}, {abc: 123124, xyz: 5}];
```

## Testing

keysort has 100% code coverage with its tests.

```console
ℹ file             | line % | branch % | funcs % | uncovered lines
ℹ -----------------------------------------------------------------
ℹ src              |        |          |         |
ℹ  constants.js    | 100.00 |   100.00 |  100.00 |
ℹ  explode.js      | 100.00 |   100.00 |  100.00 |
ℹ  keysort.js      | 100.00 |   100.00 |  100.00 |
ℹ -----------------------------------------------------------------
```

## API

### keysort(arr = [], order = "", toSorted = false)

Sorts an `Array` of `Objects` with SQL ORDER BY clause syntax. If `toSorted` is `true`, a new sorted `Array` is returned.

## License
Copyright (c) 2023 Jason Mulligan  
Licensed under the BSD-3 license.
