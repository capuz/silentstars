---
repo: "m1212e/rumble"
name: "rumble"
description: "GraphQL + Drizzle + Abilities"
readmeQualityOk: true
url: "https://github.com/m1212e/rumble"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [61, 39]
stars: 12
forks: 0
openIssues: 1
closedIssues: 1
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2024-12-14T18:11:01Z"
lastCommitAt: "2026-12-29T17:58:25Z"
lastReleaseAt: "2025-03-05T01:26:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 61
maintainers: ["m1212e", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0a8fae1fad72ab3ed83194d9febb1be72ba7d18addbf8775a76382f5dad0e09/m1212e/rumble"
discussionCount: 0
---

# rumble

rumble is a combined ability and graphql builder built around [drizzle](https://orm.drizzle.team/docs/overview), inspired by [CASL](https://casl.js.org/v6/en/). It takes much of the required configuration off your shoulders and makes creating a GraphQL (or even REST or [MCP](https://modelcontextprotocol.io)) api very easy! Additionally it offers strong support for real time data via GraphQL subscriptions!

> Please note that drizzle hasn't reached a full stable release yet. rumble needs the release candidate named in the install command below.

> Using rumble and reading these docs requires some basic knowledge about drizzle and GraphQL. If you feel stuck, please make sure to familiarize yourself with those first!

> rumble only works with postgres.

> Comes with a fully TS based client to consume any GraphQL API. See the client docs at the end to learn about usage with rumble and independent usage with any GraphQL API.

This README covers the basics. The [examples](https://github.com/m1212e/rumble/blob/HEAD/example/typescript) show every feature with comments. Writing Rust? See [the Rust section](#rust).
