---
repo: "tjmehta/keypather"
name: "keypather"
description: "Get, set, or delete deep object values using keypath strings (supports immutable operations) and more."
readmeQualityOk: true
url: "https://github.com/tjmehta/keypather"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 61
forks: 16
openIssues: 1
closedIssues: 16
watchers: 4
contributors: 8
recentReleases: 0
createdAt: "2014-02-24T01:51:21Z"
lastCommitAt: "2026-12-26T23:12:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 92
undervaluedScore: 35
maintainers: ["tjmehta"]
openGraphImageUrl: "https://opengraph.githubassets.com/308b974148bdb00b5c033e700ac35a01c9e997db0ed1ff9b670561c3d77bcf19/tjmehta/keypather"
---

# keypather [](https://github.com/tjmehta/keypather/actions/workflows/ci.yml) [](http://standardjs.com/)

Get, set, or delete a deep value using a keypath string (supports immutable operations) and more.

A collection of keypath utilities: get, set, delete, in, has, immutable set/delete, flatten, and expand.

Lightweight and parses keypaths using vanilla JS - No ```eval``` or ```new Function``` hacks!

# Installation
```bash
npm install keypather
```

# Usage

## Examples

### Import
```js
// modular imports, so you can keep your bundle lean
const get = require('keypather/get')
const set = require('keypather/set')
const del = require('keypather/del')
const immutableSet = require('keypather/immutable-set')
const immutableDel = require('keypather/immutable-del')
const keypathIn = require('keypather/in')
const hasKeypath = require('keypather/has')
const expand = require('keypather/expand')
const flatten = require('keypather/flatten')
```
