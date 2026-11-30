---
repo: "bluesky-social/group-host"
name: "group-host"
description: "atmosphere group host"
readmeQualityOk: true
url: "https://github.com/bluesky-social/group-host"
homepage: "https://chadtmiller-com.knotless.page/group-host/"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["atprotocol"]
stars: 5
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-11-05T17:29:27Z"
lastCommitAt: "2026-11-30T19:29:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 49
maintainers: ["bigmoves", "axfelix"]
openGraphImageUrl: "https://opengraph.githubassets.com/f069795097501ff17a8edea340fceb1c97137824b2fcf2cc6e25c753f1a6ccc8/bluesky-social/group-host"
---

# group-host

> **Beta.** `group-host` follows the Atmosphere Groups spec, which is in
> beta and may still change. The
> [atproto spaces](https://github.com/bluesky-social/proposals/tree/main/0016-permissioned-data)
> it builds on are in beta too.

`group-host` is a server for running groups on
[atproto](https://atproto.com). It implements the
[Atmosphere Groups spec](https://tangled.org/atmospheregroups.org/spec).

On atproto, a group is an account of its own. It has a DID, a handle
and a repo, the same as a person's account. But no one person owns it,
and nobody has its password. Its members decide what it does, through
the roles they hold in it.

## What the host is

A person's account lives on a PDS. That's the server that holds their
repo and files, signs their commits, and lets apps sign in as them. A
group's account needs a server like that too, so `group-host` is one.
To the rest of the network it's a PDS, and it answers the same
`com.atproto.repo` and `com.atproto.sync` calls any PDS does.
