---
repo: "mickey2266/AIOStreamsTVOS"
name: "AIOStreamsTVOS"
description: "An unofficial port of the AIOStreams web app for tvOS"
readmeQualityOk: true
url: "https://github.com/mickey2266/AIOStreamsTVOS"
language: "Swift"
languages: ["Swift"]
languagePcts: [88]
stars: 39
forks: 3
openIssues: 0
closedIssues: 12
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-01T19:17:41Z"
lastCommitAt: "2026-12-14T19:41:36Z"
lastReleaseAt: "2026-11-20T01:48:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 45
maintainers: ["mickey2266", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/376d79b2e694004b5a15b71ee0f3cb8c6b61c5a96033b19548a43e47775cf331/mickey2266/AIOStreamsTVOS"
---

Disclaimer: This project is vibecoded with Claude. The web app itself is the official web app from the aiostreams repo, but all the stuff on top to make it work for tvOS is courtesy of Claude.

# AIOStreams for Apple TV

The [AIOStreams](https://github.com/Viren070/AIOStreams) web app's standalone build (the one that
signs in to any Jellyfin server) on tvOS, playing through
[AetherEngine](https://github.com/superuser404notfound/AetherEngine). The page draws every screen
and the player's controls, unchanged; this app shows it in a web view over the player, as the
desktop and Android apps do, and turns the Siri Remote into the keys the page already handles.

It is unofficial and experimental. It uses private tvOS APIs, so it can't go on the App Store; the
IPA is sideloaded.

## Installing

Needs an Apple TV on tvOS 18 or later. The IPA is unsigned, so a sideloading tool that handles
Apple TV signs it with your own Apple ID before installing it; with a free Apple ID the signature
lasts 7 days, with a paid developer account a year.
