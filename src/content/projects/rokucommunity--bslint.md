---
repo: "rokucommunity/bslint"
name: "bslint"
description: "A linter for BrightScript and BrighterScript."
readmeQualityOk: true
url: "https://github.com/rokucommunity/bslint"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
stars: 33
forks: 25
openIssues: 33
closedIssues: 44
watchers: 5
contributors: 24
recentReleases: 0
createdAt: "2020-08-24T18:52:10Z"
lastCommitAt: "2026-12-05T12:26:34Z"
lastReleaseAt: "2021-10-27T15:11:44Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 81
undervaluedScore: 54
maintainers: ["TwitchBronBron", "chrisdp", "rokucommunity-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7190311c1fc9b3a07469879154a6e6dd1ccf65c2cccb828d43626262c96f885f/rokucommunity/bslint"
---

# bslint - BrighterScript Lint

[brighterscript](https://github.com/rokucommunity/brighterscript) is a Roku
BrightScript compiler featuring many diagnostics out of the box: syntax check,
function calls validation, script imports verification...

`bslint` is:

- a CLI tool to lint your code without compiling your project,
- a `brighterscript` plugin offering **additional insights** on your code.

## Installation

You need Node 10+ and `npm` or `yarn`:

```bash
# if you don't have a package.json
npm init -y

# install modules
npm install brighterscript @rokucommunity/bslint
```

**Important**: add the plugin to your `bsconfig.json` file in the root of your project,
or create a minimal `bsconfig.json` like that:

```json
{
    "plugins": [ "@rokucommunity/bslint" ]
}
```

Otherwise, you will only see issues coming from the
[brighterscript](https://github.com/rokucommunity/brighterscript) compiler.

### Command line interface (CLI)

The `bslint` command will run the BrighterScript compiler without publishing
step, only outputting the diagnostics.

*Note: the CLI can be used without adding the `bslint` plugin; you will only
get the default `brighterscript` diagnostics.*
