---
repo: "kaishi00/hermes-conduit-notifier"
name: "hermes-conduit-notifier"
description: "Hermes plugin for Hermes Conduit push notifications"
readmeQualityOk: true
url: "https://github.com/kaishi00/hermes-conduit-notifier"
homepage: "https://hermesconduit.app/"
language: "Python"
languages: ["Python"]
languagePcts: [93]
stars: 151
forks: 86
openIssues: 31
closedIssues: 454
watchers: 1
contributors: 20
recentReleases: 0
createdAt: "2026-07-18T16:20:32Z"
lastCommitAt: "2026-12-28T13:54:23Z"
status: "thriving"
tags: ["funded", "fork_magnet"]
healthScore: 99
undervaluedScore: 36
maintainers: ["kaishi00", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb7b67b6bd89291de2f6f11e3cfb1d28a376276f24908b19616d347b401ea43b/kaishi00/hermes-conduit-notifier"
fundingLinks: ["GITHUB:https://github.com/kaishi00", "KO_FI:https://ko-fi.com/agrias"]
---

# Hermes Conduit Notifier

Hermes Conduit Notifier is the open-source Hermes plugin that connects a Hermes host to the [Hermes Conduit](https://github.com/kaishi00/hermes-conduit) iPhone, iPad and Apple Watch app. [Conduit for desktop](https://github.com/kaishi00/hermes-conduit-desktop) on Mac, Windows and Linux uses it too. It started as the notification sender and now carries most of what Conduit needs from the host:

- **Notifications and calls**: approval, input, reply, failure and background-task notifications, Hermes calling you (CallKit on the phone and Watch), and Lock Screen progress while a turn runs, all delivered through the Conduit push relay in [`relay/`](https://github.com/kaishi00/hermes-conduit-notifier/blob/HEAD/relay/), end-to-end encrypted where APNs allows.
