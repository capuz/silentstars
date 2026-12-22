---
repo: "athombv/node-homey"
name: "node-homey"
description: "Homey Command-Line Interface (CLI)"
readmeQualityOk: true
url: "https://github.com/athombv/node-homey"
homepage: "https://www.npmjs.com/package/homey"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 15
forks: 22
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 29
recentReleases: 5
createdAt: "2019-10-09T07:33:50Z"
lastCommitAt: "2026-12-22T12:57:05Z"
lastReleaseAt: "2026-10-27T10:38:06Z"
status: "thriving"
tags: ["legacy_hero", "release_machine", "fork_magnet"]
healthScore: 87
undervaluedScore: 83
maintainers: ["jeroenwienk", "hmeerlo", "RobinBol"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f2a3f9cadb87dd0b1f7ff60031ff7b18641bb03a8e90bf07893780286d58fda/athombv/node-homey"
---

# Homey

Command-line interface and type declarations for Homey Apps.

## Installation

```bash
$ npm i -g homey
```

## Getting started

To get started run:

```bash
$ homey --help
```

Or read the [getting started](https://apps.developer.homey.app/the-basics/getting-started) documentation.

## Connecting to Homey

The CLI caches your profile and Homey list for five minutes. Run `homey list --refresh`
or `homey whoami --refresh` to update both. If you hit a rate limit, wait a minute before retrying.

USB discovery is off by default. Use `--usb` for one command, such as `homey app run --usb`,
or set `HOMEY_USB=1` for your shell session. Use `--no-usb` to override it.

## Reviewing an app

Run `homey app review` from an app directory. The default uses `OPENAI_API_KEY` with
`openai/gpt-5.4`. For Anthropic, set `ANTHROPIC_API_KEY` and choose an Anthropic model
with `--model`.

To use your ChatGPT plan, install [Codex CLI](https://developers.openai.com/codex/cli/)
0.179.0 or newer, sign in with ChatGPT, and run the review locally.

```bash
codex login
homey app review --auth codex
```
