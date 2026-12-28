---
repo: "Saeris/terrarium"
name: "terrarium"
description: "🏞 Self-contained atmosphere for testing ATProto applications"
readmeQualityOk: true
url: "https://github.com/Saeris/terrarium"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["atproto", "atprotocol", "sandbox", "testing"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-20T10:40:41Z"
lastCommitAt: "2026-12-28T13:30:20Z"
lastReleaseAt: "2026-11-30T19:19:57Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 54
maintainers: ["Saeris", "bumpy-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/59be0d3a39968822b561c7f5874fad35927a8a8378b529ece37ef9dee7943fb8/Saeris/terrarium"
fundingLinks: ["GITHUB:https://github.com/Saeris"]
---

# 🏞️ Terrarium

An Atmosphere in a box: a PLC directory and as many PDSes as you need on your machine, for developing and testing ATProto apps without touching the network.

---

Every account is a real `did:plc`, registered with a local PLC directory that enforces the same rules as `plc.directory`, on its own [Cirrus](https://github.com/ascorbic/cirrus) PDS running on `workerd`, the runtime Cloudflare runs it on. A Jetstream follows every PDS's firehose. Nothing it does leaves your machine, no DID reaches the public directory, and everything survives a restart.

**It's invisible to the code under test**, as [Mock Service Worker](https://mswjs.io) is. Terrarium answers at the addresses the network uses, and an interceptor hands it the requests:
