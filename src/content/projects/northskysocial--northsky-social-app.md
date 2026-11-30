---
repo: "NorthskySocial/northsky-social-app"
name: "northsky-social-app"
description: "The Northsky Social application for Web, iOS, and Android"
readmeQualityOk: true
url: "https://github.com/NorthskySocial/northsky-social-app"
homepage: "https://northsky.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 9
forks: 1
openIssues: 19
closedIssues: 18
watchers: 1
contributors: 365
recentReleases: 9
createdAt: "2026-07-01T08:27:43Z"
lastCommitAt: "2026-11-30T19:31:08Z"
lastReleaseAt: "2026-11-20T20:24:45Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 55
maintainers: ["Ashex", "mozzius", "aendra-rininsland"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3e3b48e8619cfa789dbd8d972826e5cc740bb7aaf39cd73589a4f46485d7a77/NorthskySocial/northsky-social-app"
---

# Northsky Social App

Welcome friends! This is the codebase for the Northsky social app, a client for
the AT Protocol.

Northsky is a fork of Bluesky's [social-app](https://github.com/bluesky-social/social-app),
rebranded and extended for the Northsky network. See [AGENTS.md](https://github.com/NorthskySocial/northsky-social-app/blob/HEAD/AGENTS.md)
for the fork model and how we stay mergeable with upstream.

Get the app itself:

- **Web: [northsky.app](https://northsky.app)**
- ~~**iOS: App Store**~~ - not released yet
- ~~**Android: Play Store**~~ - not released yet

## Development Resources

This is a [React Native](https://reactnative.dev/) application, written in the TypeScript programming language. It builds on the `atproto` TypeScript packages (like [`@atproto/api`](https://www.npmjs.com/package/@atproto/api)), which are also open source, but in [a different git repository](https://github.com/bluesky-social/atproto).

There is a small amount of Go language source code (in `./bskyweb/`), for a web service that returns the React Native Web application.
