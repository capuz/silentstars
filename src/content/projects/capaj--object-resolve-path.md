---
repo: "capaj/object-resolve-path"
name: "object-resolve-path"
description: "a simple utility function for getting a value at a path from an object with all the usecases properly covered"
readmeQualityOk: true
url: "https://github.com/capaj/object-resolve-path"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 66
forks: 8
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2015-07-30T14:56:23Z"
lastCommitAt: "2026-12-01T09:10:33Z"
lastReleaseAt: "2015-08-17T19:05:30Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 85
undervaluedScore: 25
maintainers: ["capaj"]
openGraphImageUrl: "https://opengraph.githubassets.com/7017975ef4cdc29c1edcbea1a1fa22cc10714dd9e334d78e743bf6ce579004bf/capaj/object-resolve-path"
---

# object-resolve-path
a simple utility function for getting a value at a path from an object with all the usecases properly covered.
Based on Path pseodoclass from https://github.com/Polymer/observe-js/blob/7e94bb14d7c44b221af7bcc874cf9898f26747d8/src/observe.js#L305

## Install
```
npm i object-resolve-path -S
```

## Usage

```javascript
const resolvePath = require('object-resolve-path');
resolvePath(someObject, 'a.b[0]');	//returns first property from b from a from someObject
resolvePath(someObject, 'a["b-a"][0]');	//this works as well, thanks to the parser/statemachine
//with variables
const someId = 'some-id'
resolvePath(someObject, `a.b['${someId}']`); //return key 'some-id' from the nested a.b object
```

Reads use ordinary JavaScript property lookup, including inherited properties.

`require('object-resolve-path/path').get(path).setValueFrom(obj, value)` can add or update the final property. It returns `false` if an intermediate property is missing or inherited, if the path contains `__proto__`, or if it accesses the `prototype` property of a function.
