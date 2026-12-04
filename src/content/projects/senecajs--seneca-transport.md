---
repo: "senecajs/seneca-transport"
name: "seneca-transport"
description: "Seneca micro-services message transport over TCP and HTTP."
readmeQualityOk: true
url: "https://github.com/senecajs/seneca-transport"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 63
forks: 46
openIssues: 13
closedIssues: 72
watchers: 11
contributors: 28
recentReleases: 0
createdAt: "2013-10-22T20:01:19Z"
lastCommitAt: "2026-12-04T04:35:14Z"
lastReleaseAt: "2016-08-25T17:32:41Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 82
undervaluedScore: 39
maintainers: ["rjrodger", "claude", "luiz-justino"]
openGraphImageUrl: "https://opengraph.githubassets.com/78b9af2456d5aed0bc55dfd8e47da41fa378e4ac661739aee7f447203e1ab827/senecajs/seneca-transport"
---

> A [Seneca.js][] plugin

# @seneca/transport

|  | This open source module is sponsored and supported by [Voxgig](https://www.voxgig.com). |
|---|---|

The standard network transport for [Seneca](https://github.com/senecajs/seneca)
microservices. It provides the `web` (HTTP and HTTPS) and `tcp`
transport types behind `seneca.listen()` and `seneca.client()`, so that
actions defined in one process can be called from another without
changing the code that sends the messages. Version 9 runs on Seneca 4
and Node.js 24 or later. Seneca 3 applications keep using
`seneca-transport` 8.3.0, which Seneca 3 loads by itself.

Full documentation: [docs/](https://github.com/senecajs/seneca-transport/blob/HEAD/docs/README.md) (tutorial, how-to guides,
reference and explanation).

## Install

```sh
npm install seneca@^4 @seneca/transport@^9
```

Write `seneca@^4`: until Seneca 4.0.0 is the npm `latest` release, a
bare `seneca` installs Seneca 3.38.0. The plugin's peer dependency is
`seneca` `^4.0.0`; `@seneca/entity` `^29.0.0` is an optional peer
dependency, needed only to rebuild entities sent between services.
