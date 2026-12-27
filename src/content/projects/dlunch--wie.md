---
repo: "dlunch/wie"
name: "wie"
description: "WIPI/J2ME Emulator"
readmeQualityOk: true
url: "https://github.com/dlunch/wie"
homepage: "https://wie-site.dlunch.net"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 214
forks: 47
openIssues: 3
closedIssues: 97
watchers: 11
contributors: 14
recentReleases: 3
createdAt: "2023-02-05T00:56:15Z"
lastCommitAt: "2026-12-26T07:19:54Z"
lastReleaseAt: "2026-10-15T06:04:02Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 98
undervaluedScore: 48
maintainers: ["dlunch", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/068ce05711f4416a8dfef69425bf768ec43cc27e65323f4c69fc702efbebcc74/dlunch/wie"
fundingLinks: ["GITHUB:https://github.com/dlunch"]
discussionCount: 13
---

# WIE

[Homepage](https://wie-site.dlunch.net) | [Try in browser](https://wie.dlunch.net)

A standalone emulator for old mobile apps based on WIPI, SKVM or J2ME.

This project is dedicated to digital preservation and educational research. Our goal is to revive the legacy of classic mobile apps and allow them to be experienced in modern environments.

- [Contribution guide](https://github.com/dlunch/wie/blob/main/CONTRIBUTING.md)
- Architecture docs: [Emulator](https://github.com/dlunch/wie/blob/HEAD/docs/architecture.md) | [KTF](https://github.com/dlunch/wie/blob/HEAD/docs/ktf.md) | [LGT](https://github.com/dlunch/wie/blob/HEAD/docs/lgt.md)

## Frontend

The web and Android/iOS frontends are maintained in this repository under `wie-web` and `wie-app`.
Building the iOS app requires Xcode 27 or later and targets iOS 15 or later.

```bash
npm install
npm run build:dev   # development web build
npm run build:prod  # production web build
npm start           # web development server
```

## Related projects

- [RustJava](https://github.com/dlunch/RustJava)
- [smaf](https://github.com/dlunch/smaf)
