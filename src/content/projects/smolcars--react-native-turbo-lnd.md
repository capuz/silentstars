---
repo: "smolcars/react-native-turbo-lnd"
name: "react-native-turbo-lnd"
description: "Pure C++ TurboModule for lnd! ⚡️"
readmeQualityOk: true
url: "https://github.com/smolcars/react-native-turbo-lnd"
language: "TypeScript"
languages: ["TypeScript", "C++"]
languagePcts: [55, 39]
stars: 9
forks: 3
openIssues: 5
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-09-03T21:31:56Z"
lastCommitAt: "2026-12-27T18:23:00Z"
lastReleaseAt: "2026-03-16T16:19:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 41
maintainers: ["hsjoberg", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/395176bcf3d0474a47112cfbc8ab0e7d4d3da2bcc18bfdedc86606a83e992dc3/smolcars/react-native-turbo-lnd"
---

# react-native-turbo-lnd

A pure C++-only TurboModule for [lnd](https://github.com/lightningnetwork/lnd).

Easily embed and interact with the Lightning Network client lnd inside an
app with a convenient API. This lib uses lnd's
[falafel](https://github.com/lightninglabs/falafel) bindings in order to run
lnd embedded inside an app.

- ⚡️ Runs [lnd](https://github.com/lightningnetwork/lnd) embedded inside your
  app

- 🕺 Epic [C++ TurboModule](https://github.com/reactwg/react-native-new-architecture/blob/main/docs/turbo-modules-xplat.md)
  bindings for interacting with lnd, sharing the same source-code for all
  platforms

- 🤯 Convenient and simple API for all lnd gRPC methods and server/bidi streams

- 🤓 Type-safety and auto-complete for all protobufs, using
  [protobuf-es](https://github.com/bufbuild/protobuf-es)

- 📦 Unopinionated core bindings for other protobuf libraries. Zero dependencies

- 👷‍♂️ Provide your own lnd binaries, or use our prebuilt ones

### Platform support:

```
✅ Android
✅ iOS
✅ macOS
✅ Windows
✅ Electrobun 2 (Bun main process) (Windows, Linux, macOS)
🚫 Web
✅ Jest mocks (all gRPC methods not yet mocked)
```
