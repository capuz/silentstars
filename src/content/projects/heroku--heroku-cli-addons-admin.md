---
repo: "heroku/heroku-cli-addons-admin"
name: "heroku-cli-addons-admin"
description: "Heroku CLI plugin to help Heroku add-on providers integrate their services with Heroku"
readmeQualityOk: true
url: "https://github.com/heroku/heroku-cli-addons-admin"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 11
forks: 3
openIssues: 0
closedIssues: 8
watchers: 80
contributors: 36
recentReleases: 1
createdAt: "2018-05-29T22:24:50Z"
lastCommitAt: "2026-12-10T18:41:59Z"
lastReleaseAt: "2026-10-01T20:58:52Z"
status: "watched"
tags: ["hidden_gem", "legacy_hero", "community_watch"]
healthScore: 93
undervaluedScore: 48
maintainers: ["dependabot[bot]", "heroku-devtools-release-workflows[bot]", "eablack"]
openGraphImageUrl: "https://avatars.githubusercontent.com/u/23211?s=400&v=4"
---

# Heroku CLI Addons Admin Plugin

Heroku CLI plugin to help Heroku add-on providers integrate their services with Heroku.

* [Heroku CLI Addons Admin Plugin](#heroku-cli-addons-admin-plugin)
* [Installation](#installation)
* [Usage](#usage)
* [Development](#development)
* [Commands](#commands)
* [Command Topics](#command-topics)

# Installation
```sh-session
$ heroku plugins:install @heroku-cli/plugin-addons-admin
```

# Usage

```sh-session
$ npm install -g @heroku-cli/plugin-addons-admin
$ heroku COMMAND
running command...
$ heroku (--version)
@heroku-cli/plugin-addons-admin/4.0.5 linux-x64 node-v22.23.5
$ heroku --help [COMMAND]
USAGE
  $ heroku COMMAND
...
```

# Development

Follow the [Developing CLI Plugins](https://devcenter.heroku.com/articles/developing-cli-plugins) guide.

# Commands

# Command Topics

* [`heroku addons`](https://github.com/heroku/heroku-cli-addons-admin/blob/HEAD/docs/addons.md) - compares remote manifest to local manifest and finds differences
