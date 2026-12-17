---
repo: "mrchantey/beet"
name: "beet"
description: "A person-centered OS with Bevy as its kernel and ATProto as its file system."
readmeQualityOk: true
url: "https://github.com/mrchantey/beet"
homepage: "https://beet.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["atproto", "bevy", "operating-system", "person-centered"]
stars: 134
forks: 8
openIssues: 0
closedIssues: 39
watchers: 5
contributors: 4
recentReleases: 0
createdAt: "2024-03-03T21:45:46Z"
lastCommitAt: "2026-12-17T10:40:19Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 47
maintainers: ["mrchantey"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d8a7fe90cef11d006581fcf0a3933673e04a0b0f5c7385764d7a7ac6fafe576/mrchantey/beet"
---

# beet

Beet is a person-centered operating system with [ATProto](https://atproto.com) as its file system and [Bevy](https://bevy.org) as its kernel.

> 🚧 Mind your step! 🚧
>
> Beet is under construction, if this project is of interest please come and say hi in the [Beet Roomy space](https://roomy.space/did:plc:ldv7dtcgryzerqtffzmleeqm).

## Crates

The beet project structure closely resembles Bevy with modules divided into crates which can be selected via feature flags.

**readiness meter**
- 🦢 ready to go: documented and tested
- 🐣 near stable: incomplete docs
- 🐉 highly experimental: here be dragons

The `beet` crate is the Rust facade. Enable its feature flags to compose capabilities, or depend on the individual libraries below.

### Core

Cross-platform primitives shared by every other crate.
