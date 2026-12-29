---
repo: "anaglyphs/lasertag"
name: "lasertag"
description: "A mixed reality multiplayer game for Oculus Quest 3"
readmeQualityOk: true
url: "https://github.com/anaglyphs/lasertag"
homepage: "https://anagly.ph"
language: "C#"
languages: ["C#"]
languagePcts: [90]
stars: 377
forks: 96
openIssues: 0
closedIssues: 9
watchers: 12
contributors: 3
recentReleases: 7
createdAt: "2024-05-29T23:02:25Z"
lastCommitAt: "2026-12-24T09:12:51Z"
lastReleaseAt: "2026-12-02T10:52:19Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 44
maintainers: ["trev3d"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/807857469/4e75f57a-01bd-49ed-9e15-2694f83778db"
---

# Lasertag

Lasertag is a mixed reality colocated multiplayer FPS for Meta Quest 3 and other XR devices. It's an experimental multiplayer game for people in the same physical space.

# [Join the beta ➔](https://www.meta.com/s/59aIPXxXi)

### [Website & video ➔](https://anagly.ph/)

### [Join the discord ➔](https://discord.com/invite/DgTqG5A6BD)

## AI Disclosure

I've used AI extensively in this project since early June 2026. I hate that AI is replacing humans in knowledge and creative work, but I have a tech job where I sit in front of a computer all day, and I don't want to do much more of that in my free time. That's my poor & selfish excuse, and I'd rather this game exist via AI than not exist at all. This is a big reason why the project is open source.

## Code

Lasertag uses Unity and the Netcode for GameObjects multiplayer package. My NGO configuration is unusual: Lasertag uses NGO's Distributed Authority mode but via LAN ('DAHost' mode) instead of through Unity's cloud services (CMB Services). While undocumented, everything but host migration works.
