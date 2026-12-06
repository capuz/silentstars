---
repo: "unhappychoice/cycle-pusher"
name: "cycle-pusher"
description: ":recycle: Cycle.js driver for Pusher"
readmeQualityOk: true
url: "https://github.com/unhappychoice/cycle-pusher"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [79, 21]
topics: ["cyclejs", "pusher", "typescript", "websocket", "library", "wrapper"]
stars: 11
forks: 0
openIssues: 1
closedIssues: 63
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2017-10-24T12:14:24Z"
lastCommitAt: "2026-12-06T12:21:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 71
maintainers: ["unhappychoice"]
openGraphImageUrl: "https://opengraph.githubassets.com/2facf136cbd9a144ca9cbe3adbfce8e2b563071960ba14f1655bfa7e58fbfb3f/unhappychoice/cycle-pusher"
---

# cycle-pusher

cycle-pusher is pusher client for [cycle.js](https://cycle.js.org/)

### Features

- Receive Pusher Channels events in Cycle.js source streams and send client events from a sink stream.
- With the [source build](#build-from-source), select events by name and observe [presence rosters and membership changes](#presence-channels).
- Use the source build to [isolate channel names by component](#isolation) and [handle send failures](#send-failures).

### Installation

Install the published npm package and its peer dependencies in your Cycle.js project:

```sh
npm install cycle-pusher@2.0.9 @cycle/run@3 xstream@11
```

The published `2.0.9` package requires `@cycle/run` 3.x and uses `pusher-js` 4.x.
See [Usage with npm 2.0.9](#usage-with-npm-209) for the selector limitations in
that release. Event-name filtering, presence selectors, and channel
namespace isolation require [building the current source](#build-from-source),
which targets `@cycle/run` 5.x.

### Types

See the [API reference](https://github.com/unhappychoice/cycle-pusher/blob/HEAD/docs/api-reference.md) for driver configuration,
selector behavior, and outgoing events.
