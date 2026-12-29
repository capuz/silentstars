---
repo: "Insality/defold-event"
name: "defold-event"
description: "Cross-Context Defold Event System"
readmeQualityOk: true
url: "https://github.com/Insality/defold-event"
language: "Lua"
languages: ["Lua"]
languagePcts: [99]
topics: ["defold", "defold-extension", "defold-library", "defold-module", "event", "profiling", "signals"]
stars: 77
forks: 12
openIssues: 0
closedIssues: 8
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-03-02T10:21:20Z"
lastCommitAt: "2026-12-29T11:28:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 34
maintainers: ["Insality", "britzl"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/766094372/32ad3aa7-2645-428c-a78a-3a0cda8268ad"
fundingLinks: ["GITHUB:https://github.com/Insality", "KO_FI:https://ko-fi.com/insality", "BUY_ME_A_COFFEE:https://buymeacoffee.com/insality"]
---

**Event** is a lightweight signals toolkit for the [Defold](https://defold.com/) game engine.
It helps you decouple systems using publish-subscribe patterns, delayed queues, and promise-like chains while keeping Defold script context safe.

```lua
on_click:subscribe(handler, self)           -- Event: local pub-sub
events.trigger("player_died")               -- Events: global by id
queue:push(item)                            -- Queue: kept until handled
delay(1):next(show):catch(fail)             -- Promise: async chain
```

## Features

- **Event Management**: Create, trigger, subscribe, unsubscribe to events.
- **Cross-Context**: You can subscribe to events from different scripts.
- **Callback Management**: Attach callbacks to events with optional context.
- **Global Events**: Use string identifiers to trigger events from anywhere in your game.
- **Queue**: Store events in a queue until they are processed by subscribers.
- **Global Queues**: Access queue instances from anywhere in your game using string identifiers.
- **Promise**: Handle asynchronous operations with promise-style chaining.
- **Logging**: Set a logger to log event activities.
