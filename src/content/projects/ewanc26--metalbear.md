---
repo: "ewanc26/metalbear"
name: "metalbear"
description: "An AT Protocol Personal Data Server written primarily in C and C++."
readmeQualityOk: true
url: "https://github.com/ewanc26/metalbear"
homepage: "https://bear1.croft.click"
language: "C"
languages: ["C"]
languagePcts: [81]
topics: ["atproto", "c", "pds", "at-protocol", "atproto-pds", "atprotocol", "bluesky", "clang"]
stars: 8
forks: 0
openIssues: 10
closedIssues: 86
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-07-20T16:39:15Z"
lastCommitAt: "2026-12-16T14:42:00Z"
lastReleaseAt: "2026-08-05T13:11:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 54
maintainers: ["ewanc26", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c6a350942162f1c64bd3548a5812caa6338a9c27432124cec558eebf85bc64b6/ewanc26/metalbear"
fundingLinks: ["GITHUB:https://github.com/ewanc26", "KO_FI:https://ko-fi.com/ewancroft", "LIBERAPAY:https://liberapay.com/ewanc26"]
---

# MetalBear

MetalBear is an AT Protocol Personal Data Server written in C23 and built on [Wolfram](https://github.com/ewanc26/wolfram); it hosts multiple accounts and federates with Bluesky's relays and AppView.

## Core Features

- `com.atproto.server.describeServer`, `createSession`, `getSession`,
  `refreshSession`, and `deleteSession`
- restart-persistent, HS256-signed AT Protocol access/refresh JWTs with refresh
  rotation, a bounded reuse grace period, and revocation
- durable standard and privileged app passwords with one-time password display,
  scope-preserving sessions, listing, and revocation of associated refresh chains
- repository-key-signed `com.atproto.server.getServiceAuth` JWT issuance with
  audience, method, protected-method, and expiration validation
- authenticated `com.atproto.repo` record creation, update, deletion, batch
  writes, and CAR import
- experimental personal [Spaces](https://github.com/ewanc26/metalbear/blob/HEAD/docs/spaces.md): private records for the
  account itself, by main-password session or OAuth `space:` permissions
- public record reads, collection listing, repo description, and latest commit
- full or revision-filtered CAR repository…
