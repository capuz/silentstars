---
repo: "jobinlawrance/jellyfin-xray"
name: "jellyfin-xray"
description: "Prime Video-style X-Ray for Jellyfin: shows which actors are on screen, worked out on your own server."
readmeQualityOk: true
url: "https://github.com/jobinlawrance/jellyfin-xray"
language: "C#"
languages: ["C#"]
languagePcts: [79]
stars: 111
forks: 5
openIssues: 10
closedIssues: 14
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-18T16:58:12Z"
lastCommitAt: "2026-12-29T13:28:28Z"
lastReleaseAt: "2026-12-20T09:25:27Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 86
undervaluedScore: 32
maintainers: ["jobinlawrance", "erstenor"]
openGraphImageUrl: "https://opengraph.githubassets.com/612028fa7b3c6125f6e98e7b95b4e1ddb413f797c239924ac85bb6d554bc7722/jobinlawrance/jellyfin-xray"
---

# Jellyfin X-Ray

Shows which actors are on screen, and when, for movies and TV episodes. Everything is computed locally.

**Status:** early. The plugin analyses films and episodes and shows who is in the current scene in Jellyfin's web player.
Anyone can suggest a fix for a wrong name, and admins approve it. Other apps are listed under [Apps](#apps).

**Names can be wrong or missing.** People are recognised by machine learning, which is not perfect. Faces that are
masked, turned away, dark or small are often missed. See [Fix a wrong name](#fix-a-wrong-name).

Developed largely with AI assistance (Claude), reviewed and tested by the maintainer.

**Testers wanted:** do you run Jellyfin on a machine with an **NVIDIA** or **AMD** graphics card, or on a **Rockchip**
board (RK3588, RK3568)? GitHub's build machines have no GPU, so X-Ray can only be tested on hardware like yours. One script
tests it in a throwaway container, without touching your server, and writes a report to paste back: see
[TESTERS.md](https://github.com/jobinlawrance/jellyfin-xray/blob/HEAD/TESTERS.md).
