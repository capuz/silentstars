---
repo: "wigwoo1/Sonic-Adventure-DC-Decomp"
name: "Sonic-Adventure-DC-Decomp"
description: "A Full Decompile of the USA Dreamcast version of Sonic Adventure. Eventual Android/3DS Ports"
readmeQualityOk: true
url: "https://github.com/wigwoo1/Sonic-Adventure-DC-Decomp"
language: "C"
languages: ["C", "Python"]
languagePcts: [72, 25]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-10-18T09:56:53Z"
lastCommitAt: "2026-12-02T09:31:01Z"
lastReleaseAt: "2026-10-24T21:09:26Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 53
maintainers: ["wigwoo1"]
openGraphImageUrl: "https://opengraph.githubassets.com/b853a1ed60e96c05cf028b04a5a74a4c1b83144c2dbae5fc06f251ffc2afac7c/wigwoo1/Sonic-Adventure-DC-Decomp"
---

# Sonic Adventure Japanese-source native-port research

Work in progress using the complete matching Japanese Dreamcast HDR-0001 v1.007
source as the primary development base. **There is no playable native PC port yet.**
Overall estimate: 10% of weighted milestones, not measured code coverage.

The original Japanese matching build is verified. The isolated GCC baseline also
builds: 247 code images and seven motion-data images, with all 4,160 manifest file
hashes checked. GCC still targets Dreamcast SH-4. A native Windows task/heap
component now links with real cleanup functions and a documented 64-bit allocator
adaptation; 1,610 host API checks pass. There is no native game loop yet. English
localization remains unimplemented; clip identities are candidate anchors only.

The portable matrix backend passes 2,946 checks, and adapted renderer data-access
helpers pass 2,624 checks. The complete model renderer compiles with 14 native
entry points. A shared Ninja/renderer matrix runtime now passes its original
Japanese contracts, backend checks and real task regressions.
