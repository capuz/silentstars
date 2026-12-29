---
repo: "tamatebako/tebako"
name: "tebako"
description: "tebako — the packaging and loading ecosystem: single-executable apps from any runtime, platform, and payload. Docs: docs/spec/"
readmeQualityOk: true
url: "https://github.com/tamatebako/tebako"
homepage: "https://www.tebako.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
stars: 450
forks: 21
openIssues: 18
closedIssues: 450
watchers: 6
contributors: 8
recentReleases: 0
createdAt: "2021-07-18T07:29:47Z"
lastCommitAt: "2026-12-29T17:08:38Z"
lastReleaseAt: "2026-08-21T22:28:19Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 99
undervaluedScore: 38
maintainers: ["tebako-ci", "ronaldtse", "tebako-fleet[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6664a05f749da4d738b0b51f86657df6541afd10211d15bb108a8cd5c5f3638f/tamatebako/tebako"
---

# tebako

**One file. Any app. Every OS.**

tebako packs an application and everything it needs into a single
executable — or a small executable plus shared, machine-cached runtime
images — that runs with zero installation, zero system dependencies, and
zero knowledge that tebako exists. It is a packaging and loading
ecosystem: any runtime (ruby today, more languages later), any platform
(linux gnu/musl, macOS, Windows), any payload (apps, data, native tools),
any composition (payloads recursively mounting payloads at paths).

```
you write an app        →   tebako press       →   one file (or file + cache)
your users              →   run it             →   it just works
```
