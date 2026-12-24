---
repo: "ethchor/messenger"
name: "messenger"
description: "End-to-end encrypted messenger on MLS (RFC 9420) with a zero-trust server. Rust core, SwiftUI and Compose apps."
readmeQualityOk: true
url: "https://github.com/ethchor/messenger"
language: "Kotlin"
languages: ["Kotlin", "Rust", "Swift"]
languagePcts: [33, 32, 31]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-17T20:43:58Z"
lastCommitAt: "2026-12-24T10:50:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 47
maintainers: ["ethchor"]
openGraphImageUrl: "https://opengraph.githubassets.com/46f126093b986aeb0af4e2099169df0546927377fa290f743495ea5e73a29d6b/ethchor/messenger"
---

# Messenger

An end-to-end encrypted messenger for a small circle: you, your partner, your friends, and later a work space. Every conversation is an MLS group (RFC 9420) on the X-Wing hybrid post-quantum ciphersuite. The server only relays ciphertext between mailboxes it can't link together.

The apps are called **Qchat**. The code, the ids and Claude's connector say `messenger`.

One Rust core runs on every platform. Native apps sit on top of it: SwiftUI for iPhone and Mac (iOS 17, macOS 14), Jetpack Compose for Android (8.0 and later), and a command-line client for development, tests, and [letting Claude into the chats you pick](https://github.com/ethchor/messenger/blob/HEAD/docs/CONNECT-CLAUDE.md).

- [What works](#what-works)
- [How it fits together](#how-it-fits-together): the pieces, the code, identity, sending, ordering, adding people, crash safety, files, notifications, location, what the server learns, the API
- [Run it](#run-it): the server, tests, the CLI, the apps, notifications, generated code
- [CI and releases](#ci-and-releases)
- [More](#more)

## What works

This is Phase 0 plus the v0.1 apps. Working today:
