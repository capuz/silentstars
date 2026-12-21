---
repo: "jordansmall/spindrift"
name: "spindrift"
description: "A nix-based agent automation harness."
readmeQualityOk: true
url: "https://github.com/jordansmall/spindrift"
language: "Go"
languages: ["Go"]
languagePcts: [85]
stars: 5
forks: 1
openIssues: 109
closedIssues: 4562
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-06-30T15:47:17Z"
lastCommitAt: "2026-12-21T14:36:46Z"
lastReleaseAt: "2026-07-16T07:04:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 58
maintainers: ["jordansmall"]
openGraphImageUrl: "https://opengraph.githubassets.com/8bc0793fbc2c35458a2a9b96356fc919353ece5071fa327f14f8027629e41e41/jordansmall/spindrift"
---

# spindrift

*A nix-based agent automation harness, consumed as a flake.*

Label an issue `ready-for-agent` and run `spindrift dispatch`. A headless coding
agent clones the repo into a disposable, nix-built Box, works the issue with a
token scoped to that one repo, and opens a pull request. The Box has no access
to the host. A launcher on the host watches CI and decides whether the PR
merges.

The design rests on two choices. [`CONTEXT.md`](https://github.com/jordansmall/spindrift/blob/HEAD/CONTEXT.md) defines the terms
used below.

1. **The Box is the isolation boundary.** The agent runs with permission
   prompts skipped. That is safe because the Box is thrown away after each
   issue, and the Box holds no forge token, so the agent can reach only what
   the Launcher relays.
2. **The toolchain is a nix image.** The Box is built from the same pinned
   nixpkgs as your dev shell, so the agent gets the tools you have. There is
   no Dockerfile to maintain.

You don't clone spindrift. Your own flake, the Consumer flake, imports it and
picks one option for each of these at build time:
