---
repo: "senecajs/seneca-entity"
name: "seneca-entity"
description: "Entity plugin for seneca"
readmeQualityOk: true
url: "https://github.com/senecajs/seneca-entity"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [57, 43]
stars: 13
forks: 16
openIssues: 30
closedIssues: 15
watchers: 5
contributors: 12
recentReleases: 0
createdAt: "2016-02-16T18:27:42Z"
lastCommitAt: "2026-12-04T04:34:58Z"
lastReleaseAt: "2016-08-25T17:09:06Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 74
undervaluedScore: 53
maintainers: ["rjrodger", "claude", "luiz-justino"]
openGraphImageUrl: "https://opengraph.githubassets.com/09bfec4dcddb9de7e5738c6648bf1a17a08cdc2dd4335c8fa39f5c6e41fade9d/senecajs/seneca-entity"
---

> A [Seneca.js](https://www.npmjs.com/package/seneca) plugin

# @seneca/entity

The Seneca entity plugin: a data API in the style of ActiveRecord,
built on Seneca messages. `seneca.entity('person')` gives you objects
with `save$`, `load$`, `list$` and `remove$` methods, and each method
is a message (`sys:entity,cmd:save`) answered by a store plugin, so
stores, validation, business rules and remote services plug in through
ordinary Seneca patterns. An in-memory store is included. Requires
Seneca 4 and Node.js 24 or later. Seneca 3 applications keep
seneca-entity 28.

|  | This open source module is sponsored and supported by [Voxgig](https://www.voxgig.com). |
|---|---|

## Install

```sh
npm install seneca@^4 @seneca/entity
```

Versions up to 28.1.0 were published as `seneca-entity`; from 29.0.0
the package is `@seneca/entity` (28.2.0 was prepared but not
published). Version 29 requires Seneca 4 (peer dependency `seneca`
`^4.0.0`). The default store, `@seneca/mem-store`, is installed with
it.
