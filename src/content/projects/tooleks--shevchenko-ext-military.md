---
repo: "tooleks/shevchenko-ext-military"
name: "shevchenko-ext-military"
description: "shevchenko.js extension for declension of Ukrainian military ranks and appointments"
readmeQualityOk: true
url: "https://github.com/tooleks/shevchenko-ext-military"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
stars: 15
forks: 1
openIssues: 0
closedIssues: 1
watchers: 5
contributors: 1
recentReleases: 1
createdAt: "2024-10-01T17:38:49Z"
lastCommitAt: "2026-12-04T20:25:25Z"
lastReleaseAt: "2026-12-04T20:12:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 43
maintainers: ["tooleks"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1ec6fe82ee880dcb68262a43e8bedc5eae12d9d568451c3c37526c594ba0378/tooleks/shevchenko-ext-military"
---

# shevchenko.js military extension

An extension for [shevchenko.js](https://github.com/tooleks/shevchenko-js) that declines Ukrainian military ranks and appointments.

## User Guide

### Installation

#### npm

Install the library and the extension with [npm](https://docs.npmjs.com):

```bash
npm install --save shevchenko@^4.0.0 shevchenko-ext-military
```

### Import

The package has a CommonJS module and an ECMAScript module.

#### CommonJS

```JavaScript
const { militaryExtension } = require('shevchenko-ext-military');
```

#### ECMAScript

```JavaScript
import { militaryExtension } from 'shevchenko-ext-military';
```

### Use Cases

#### Decline a military rank and appointment

Register the extension once. Then pass `militaryRank` and `militaryAppointment` together with the name. This example puts all fields in the genitive case.
