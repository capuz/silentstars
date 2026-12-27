---
repo: "autobutler-org/quark"
name: "quark"
description: "Turn old hard drives into fast, private, secure cloud storage at home."
readmeQualityOk: true
url: "https://github.com/autobutler-org/quark"
homepage: "https://quark.autobutler.org"
language: "Dart"
languages: ["Dart", "Go"]
languagePcts: [64, 33]
stars: 12
forks: 2
openIssues: 61
closedIssues: 2265
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2025-02-08T06:40:12Z"
lastCommitAt: "2026-12-27T12:29:53Z"
lastReleaseAt: "2025-09-08T23:58:48Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 77
maintainers: ["brandonapol", "jamesaorson"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e305ee6968d0a018571ee4fe997e407e30c8886c38135b64d96b175df66a2ea/autobutler-org/quark"
---

# Quark

Your own private cloud, running in your house. Photos, files, documents — all on hardware you own, off servers you don't trust.

---

## What is it?

Quark is a self-hosted personal cloud that runs on a device in your home. Think Google Drive or iCloud, except the data never leaves your house and nobody's training AI on your family photos.

You buy the hardware once. No subscriptions. No data mining. It's yours.

It includes files, photos, videos, music, books, calendar, household chat (end-to-end encrypted), documents/sheets/slides, RSS/Atom feeds, and a per-account end-to-end encrypted password vault (with opt-in biometric unlock and native mobile password autofill — see [Native Password Autofill](https://github.com/autobutler-org/quark/blob/HEAD/docs/architecture/native-autofill.md) for architecture and current iOS/Android setup status).

## Stack

- **Go** + Gin — backend server
- **Flutter** — cross-platform frontend (web, iOS, Android)
- **PostgreSQL** — database
- **OpenTelemetry** — observability
