---
repo: "apimatic/apimatic-cli"
name: "apimatic-cli"
description: "A CLI for APIMatic to validate and transform API specs and to create client libraries."
readmeQualityOk: true
url: "https://github.com/apimatic/apimatic-cli"
homepage: "https://www.apimatic.io/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 92
forks: 15
openIssues: 35
closedIssues: 59
watchers: 0
contributors: 25
recentReleases: 0
createdAt: "2016-09-06T06:20:08Z"
lastCommitAt: "2026-12-04T04:43:28Z"
lastReleaseAt: "2021-12-02T09:45:35Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 48
maintainers: ["saeedjamshaid", "sohail2721", "WasifIsrar"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8cdbc35a3684930909fb111a016ffdd388e9daa64436910481e7adf89521bfc/apimatic/apimatic-cli"
---

@apimatic/cli
=============

The official CLI for APIMatic.

# Requirements

Node.js 22.14 or newer, for every command. Install with `@2`: on an older Node, npm skips a
`latest` release whose `engines` it fails and a bare `@apimatic/cli` silently installs CLI v1.
With `@2` npm only warns, so the install succeeds and the CLI then refuses to run, naming the
version it found.

Git 2.38 or newer on your `PATH`, for `sdk generate` and `sdk publish` to keep your changes to a
generated SDK across regenerations. Without it the commands still generate, and warn that your
customizations will not persist.

# Getting Started

To get started with APIMatic's CLI using a step by step wizard, run the following command: 

```sh-session
$ apimatic quickstart
```

# Usage
```sh-session
$ npm install -g @apimatic/cli@2
$ apimatic COMMAND
running command...
$ apimatic --help [COMMAND]
USAGE
  $ apimatic COMMAND
...
```
