---
repo: "ioBroker/ioBroker.socketio"
name: "ioBroker.socketio"
description: "DEPRECATED: socket.io is no longer supported by ioBroker. Use ioBroker.ws instead."
readmeQualityOk: true
url: "https://github.com/ioBroker/ioBroker.socketio"
language: "HTML"
languages: ["HTML"]
languagePcts: [93]
topics: ["iobroker", "smarthome", "web", "remote-control"]
stars: 25
forks: 16
openIssues: 6
closedIssues: 99
watchers: 3
contributors: 15
recentReleases: 0
createdAt: "2014-09-22T20:07:34Z"
lastCommitAt: "2026-12-28T14:46:08Z"
lastReleaseAt: "2020-07-27T21:59:24Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 95
undervaluedScore: 68
maintainers: ["dependabot[bot]", "github-actions[bot]", "GermanBluefox"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4a05f6d433cad5b00a272215b76c497ea4219d1aea093ba527c7648aa08ee2f/ioBroker/ioBroker.socketio"
---

# ioBroker socket.io

  [](https://www.npmjs.com/package/iobroker.socketio)

> **Warning**
>
> **Deprecated.** socket.io is no longer supported by ioBroker, and this adapter is not developed further. It will be
> removed from the repository. Use the adapter [ws](https://github.com/ioBroker/ioBroker.ws) (pure web sockets)
> instead: its client has the API of socket.io. The web adapter has its own socket since version 10 and no longer
> uses a socketio instance.

This adapter is used by WEB applications and adapters to communicate with ioBroker using websockets and the socket.io protocol.

**Important Note: Since v4.0 of this adapter, pure Websockets are used exclusively! Socket.io is no longer implemented by the socket.io library but simulated via pure WebSockets!**

Users can use this adapter to connect their products to ioBroker via web sockets.
Actually, this adapter could be used by echarts, vis and many other adapters to extract data from ioBroker.

If possible, please use [`iobroker.ws`](https://github.com/ioBroker/ioBroker.ws) instead of this adapter.
