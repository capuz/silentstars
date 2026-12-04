---
repo: "sourpatchdad/patchboard"
name: "patchboard"
description: "Self-hosted homelab dashboard and start page. Finds your Docker apps, shows what needs you, and puts the fix one click away: containers, Sonarr, Radarr, downloads, Home Assistant, wall tablets and e-ink."
readmeQualityOk: true
url: "https://github.com/sourpatchdad/patchboard"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
topics: ["dashboard", "docker", "home-server", "homelab", "self-hosted", "eink", "home-assistant", "jellyfin", "kiosk", "monitoring"]
stars: 50
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-04T18:39:52Z"
lastCommitAt: "2026-12-04T20:02:01Z"
lastReleaseAt: "2026-11-12T03:28:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 42
maintainers: ["sourpatchdad", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1446056581/83b3ff55-15e6-4190-81a2-8b2d008a6694"
discussionCount: 0
---

# <img src="https://raw.githubusercontent.com/sourpatchdad/patchboard/HEAD/web/public/icon-192.png" alt="" width="40" align="top"> Patchboard

A self-hosted homelab dashboard and start page that tells you what's broken.
It reads the Docker socket, finds your apps, and puts a stopped container, a full pool or a stuck
download at the top, one click from the fix.

## Why Patchboard

- **Problems first.** Home opens on what needs you: a crashed container, a
  pool filling up, a stalled download, an app that stopped answering. When
  nothing does, it says so in two words and gets out of the way.
- **The fix is one click away.** Every problem links to its container:
  live logs, your runbook's section for it, restart, and an update that shows
  the release notes first, marks security fixes and breaking changes, and
  rolls back on its own if the new image doesn't come back healthy.
- **It sets itself up.** It finds your apps in Docker, fills in their
  addresses, and connects Sonarr, Radarr, Prowlarr, Lidarr and Readarr with
  one press, reading the key from the app's own settings without it ever
  reaching a browser.
