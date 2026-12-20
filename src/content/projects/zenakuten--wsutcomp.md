---
repo: "zenakuten/WSUTComp"
name: "WSUTComp"
description: "UT2004 mutator providing ping compensation, bright skins, hit sounds, and more"
readmeQualityOk: true
url: "https://github.com/zenakuten/WSUTComp"
language: "UnrealScript"
languages: ["UnrealScript"]
languagePcts: [94]
stars: 5
forks: 9
openIssues: 1
closedIssues: 5
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2024-03-09T22:27:03Z"
lastCommitAt: "2026-12-20T14:55:17Z"
lastReleaseAt: "2024-12-19T01:21:28Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 91
maintainers: ["Calypto", "zenakuten"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d5a062b5c602c375d214aa5f55a51b23f4e3135ceabe7d6fdfa9bd70cfcc7e9/zenakuten/WSUTComp"
---

# WSUTComp

Wicked Sick UTComp  
Based on [UTCompOmni 1.71](https://github.com/zenakuten/UTCompOmni), which was in turn based on [UTComp 1.8c](https://github.com/Deaod/UTComp)

[Player Guide](https://github.com/zenakuten/WSUTComp/blob/HEAD/Docs/client/user-guide.md) / [Server Guide](https://github.com/zenakuten/WSUTComp/blob/HEAD/Docs/server/server-guide.md)

Release Notes

V36
- bump version to v36

V35
- Netcode
  - Add handling for unregistered shots caused by knockback not yet reaching your client
    - Add "Push Grace" server setting (default on) when firing fully-compensated weapons (anything except Assault Rifle, Bio, Link plasma, Minigun; the Link beam is included when "Link Beam Client Aim" is on)
  - Add "Link Beam Client Aim" server setting (default on): each Link beam hit follows the aim and position you had on your screen; it is now fully-compensated
  - Your own Link beam now appears the moment you press fire and disappears the moment you release, instead of having to wait a RTT (quick taps showed no beam at all)
  - Add "Vehicle Snap" client setting under Misc tab which disables smoothing for vehicles, which reduces some delay in vehicle positions at the cost of…
