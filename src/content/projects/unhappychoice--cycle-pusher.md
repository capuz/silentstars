---
repo: "unhappychoice/cycle-pusher"
name: "cycle-pusher"
description: ":recycle: Cycle.js driver for Pusher"
readmeQualityOk: true
url: "https://github.com/unhappychoice/cycle-pusher"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [61, 36]
topics: ["cyclejs", "pusher", "typescript", "websocket", "library", "wrapper"]
stars: 11
forks: 0
openIssues: 15
closedIssues: 10
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2017-10-24T12:14:24Z"
lastCommitAt: "2026-11-30T15:16:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "under_pressure"]
healthScore: 82
undervaluedScore: 62
maintainers: ["unhappychoice", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c301bcdf1ec3ee3778ff0ecb9139afe549f6cd4fb449749cc10aadf225c2bf50/unhappychoice/cycle-pusher"
---

# cycle-pusher

cycle-pusher is pusher client for [cycle.js](https://cycle.js.org/)

### Installation

Install the published npm package and its peer dependencies in your Cycle.js project:

```sh
npm install cycle-pusher@2.0.9 @cycle/run@3 xstream@11
```

The published `2.0.9` package requires `@cycle/run` 3.x. The current source in this
repository targets `@cycle/run` 5.x.

### Types
```typescript
const makePusherDriver = (app_key: string, configuration: Config): Driver<Stream<PayloadInput>, PusherSource>

interface PusherSource {
    select(channelName: string, eventName: string): Stream<any>;
    selectMembers(channelName: string): Stream<Member[]>;
    selectMemberAdded(channelName: string): Stream<Member>;
    selectMemberRemoved(channelName: string): Stream<Member>;
}

interface Member {
    id: string;
    info: any;
}

interface PayloadOutput {
    channelName: string;
    eventName: string;
    data: any;
}

interface PayloadInput {
    channelName: string;
    eventName: string;
    data: any;
}
```
