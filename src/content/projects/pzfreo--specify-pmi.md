---
repo: "pzfreo/specify-pmi"
name: "specify-pmi"
description: "Interview-driven AP242 PMI authoring for STEP parts in Rust and Python"
readmeQualityOk: true
url: "https://github.com/pzfreo/specify-pmi"
homepage: "https://draftwright.io/specify"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
topics: ["3d", "ap242", "cad", "mbd", "nist", "pmi", "pmi-certification", "step"]
stars: 59
forks: 6
openIssues: 41
closedIssues: 59
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-10-08T16:41:48Z"
lastCommitAt: "2026-12-01T23:44:57Z"
lastReleaseAt: "2026-10-27T09:41:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 40
maintainers: ["pzfreo"]
openGraphImageUrl: "https://opengraph.githubassets.com/f56ce6340b8382080233f3b0dd0e602a5ebb265eb4dddd6489ef6093d421ddb9/pzfreo/specify-pmi"
---

# Specify

**Add manufacturing intent to a STEP part, write it as AP242 semantic PMI, and keep it with the
part as the model changes.**

Specify reads a STEP part and recognises its features: holes, threads, hole patterns, slots,
bosses and turned diameters. It then asks what a drawing would need to say, and proposes an
answer, with its reason, for each question:

- the material;
- what each hole is for;
- which faces are datums;
- fits, threads, positions;
- surface finish and the general tolerance.

It writes requirements into the STEP file as AP242 semantic PMI and verifies them by reading
the file back. When the part changes, Specify carries requirements to the new revision and lists
anything it could not place.

Specify captures manufacturing intent; it is not a DFM (design-for-manufacturability) checker.
It does not judge whether a part can be made, or how cheaply: wall thickness, tool access,
draft, internal radii or cost. The facts it reports — the features it recognises — can inform
that judgement, made by an engineer or an AI.
