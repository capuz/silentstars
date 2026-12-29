---
repo: "ioBroker/ioBroker.text2command"
name: "ioBroker.text2command"
description: "Convert text into commands"
readmeQualityOk: true
url: "https://github.com/ioBroker/ioBroker.text2command"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [56, 43]
topics: ["iobroker", "smarthome", "parser", "text-parser"]
stars: 29
forks: 17
openIssues: 4
closedIssues: 123
watchers: 6
contributors: 30
recentReleases: 0
createdAt: "2016-01-28T19:47:12Z"
lastCommitAt: "2026-12-29T11:09:33Z"
lastReleaseAt: "2022-02-16T22:33:36Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 95
undervaluedScore: 64
maintainers: ["dependabot[bot]", "GermanBluefox", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/edf106c5888a60c149b94b840cc366b9bb47fb27f62ebe73bb5c3c8f3f4f1258/ioBroker/ioBroker.text2command"
---

# ioBroker.text2command

  [](https://www.npmjs.com/package/iobroker.text2command)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information on how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Description
This adapter can convert normal sentences, like `Switch light in kitchen on` to specific command and sets the state `adapter.0.device.kitchenLight` to `true`.

This adapter makes no sense to be activated standalone. It should be used with other adapters like telegram or Android app **`iobroker.vis`**.

## Usage
To execute command, write state **`text2command.<INSTANCE>.text`** with sentence. You will always get the answer in `text2command.<INSTANCE>.response`.

If you define **Answer to ID**, the answer will be written in this ID too. This is required for e.g. to realise the voice acknowledges.

You can send a message via `sendTo` from `javascript`. The answer will come in the message back:
