---
repo: "MMRIZE/MMM-AlertExt"
name: "MMM-AlertExt"
description: "Alternative alert module for MagicMirror"
readmeQualityOk: true
url: "https://github.com/MMRIZE/MMM-AlertExt"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [72]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-02-21T14:54:25Z"
lastCommitAt: "2026-12-04T19:58:43Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 80
undervaluedScore: 35
maintainers: ["KristjanESPERANTO"]
openGraphImageUrl: "https://opengraph.githubassets.com/400c1dad05bbf3c85362e884e2d3e39a6fc449f6984dbf93381dc07f3106effa/MMRIZE/MMM-AlertExt"
fundingLinks: ["KO_FI:https://ko-fi.com/eouia"]
discussionCount: 1
---

# MMM-AlertExt
Alternative alert module for MagicMirror

## Demo

[Click to Youtube](https://www.youtube.com/watch?v=fT6oopGojMM)

## Why?
- I need a more decorated alert feature than the current default `alert` module.
- Not only `SHOW_ALERT`, I want to see more various notifications and messages on the screen. (e.g. `Log.log()`, `UnhandledExceptionError`, `CALENDAR_UPDATED` notifications...)
- I make this module for a kind of shared programmable output-presenter of some modules.

## Installation
```sh
cd <MagicMirror Directory>/modules
git clone https://github.com/MMRIZE/MMM-AlertExt
```

## Update
```sh
cd ~/MagicMirror/modules/MMM-AlertExt
git pull
```

## Configuration
> By the purpose of this module, you don't need the `default alert` module in your config. remove it from the config.

### The simplest config for lazy guys
**Trust me. Just this is enough.**
```js
{
  module: 'MMM-AlertExt',
},
```

### For serious(?) user
```js
{
  module: 'MMM-AlertExt',
  config: {
    notification: { disabled: false }, // to monitor all notification
    exception: { disabled: false }, // to monitor Frontend errors/exceptions
  }
}
```
