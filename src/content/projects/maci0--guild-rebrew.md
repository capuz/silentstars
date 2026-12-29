---
repo: "maci0/guild-rebrew"
name: "guild-rebrew"
description: "Byte-identical C89 reconstruction of Europa 1400: The Guild (server.dll), matched with rebrew and MSVC 6."
readmeQualityOk: true
url: "https://github.com/maci0/guild-rebrew"
language: "C"
languages: ["C"]
languagePcts: [88]
stars: 7
forks: 3
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 5
recentReleases: 8
createdAt: "2026-02-26T15:42:19Z"
lastCommitAt: "2026-12-29T17:57:15Z"
lastReleaseAt: "2026-11-01T02:13:54Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 82
maintainers: ["maci0"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac5dc27c3602fe4355f248c64413e94a70bdc128a4a5f42835f905af7ecc78c5/maci0/guild-rebrew"
---

# guild-rebrew

Learn a trade, run workshops, marry well, and bribe, sue and scheme your way into the town's offices. **Europa 1400: The Guild** came out in 2002. This project reconstructs the C source of its Gold Edition 2.06 and rebuilds the original programs with the compiler of the time, Microsoft Visual C++ 6. Both servers and the English Direct3D client already come out byte for byte identical.

[Status](#status) · [Build](#build) · [Contribute](#contribute) · [Documentation](https://github.com/maci0/guild-rebrew/blob/HEAD/docs/README.md) · [Current work](https://github.com/maci0/guild-rebrew/blob/HEAD/docs/TODO.md)

*The game's state machines and C functions in the [atlas graph](https://maci0.github.io/guild-rebrew/#/graph).*

## How the game works

The [state machine atlas](https://maci0.github.io/guild-rebrew/) draws the game's rules as diagrams you can run: how the weather is rolled, what a courtship needs, when an apprentice becomes a master. Set the inputs, fire events and watch the state change. Most steps name the C line or native address behind them.
