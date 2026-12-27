---
repo: "Colorado-Mesh/rsNomad"
name: "rsNomad"
description: "Rust Nomad Network (page/file hosting) for Reticulum / rsReticulum"
readmeQualityOk: true
url: "https://github.com/Colorado-Mesh/rsNomad"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-07-17T13:18:18Z"
lastCommitAt: "2026-12-27T16:44:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 33
maintainers: ["rinchen", "zevaryx"]
openGraphImageUrl: "https://opengraph.githubassets.com/7035f227cb4547a17d187a0d00542e4420ecd2c6388210eb6a79e864bdef0bd4/Colorado-Mesh/rsNomad"
---

# rsNomad

**Rust Nomad Network page/file hosting for Reticulum.**

[NomadNet](https://github.com/markqvist/NomadNet) |
[Reticulum Manual](https://reticulum.network/manual/) |
[rsReticulum](https://github.com/ratspeak/rsReticulum) |
[rsLXMF](https://github.com/ratspeak/rsLXMF) |
[mesh-client](https://github.com/Colorado-Mesh/mesh-client) |
[Ratspeak](https://github.com/ratspeak/Ratspeak)

---

rsNomad is a Rust implementation of Nomad Network **page, file, and media hosting**
over Reticulum Links, plus shared **client request helpers** (path hashes, bodies,
timeouts). This is not a fork of NomadNet; it is NomadNet interaction-layer
behavior written in a different language, focused on staying interoperable with
Python NomadNet **1.5.2** hosting (`Node.py` pages/files/media including
non-WebP→WebP conversion) and MeshChat / mesh-client browsers. It is not the
source-of-truth implementation — do not treat it as one.
