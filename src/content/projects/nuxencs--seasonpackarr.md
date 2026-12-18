---
repo: "nuxencs/seasonpackarr"
name: "seasonpackarr"
description: "A companion app for autobrr that automagically hardlinks downloaded episodes into a season folder when a season pack is announced, eliminating the need for re-downloading existing episodes."
readmeQualityOk: true
url: "https://github.com/nuxencs/seasonpackarr"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["autobrr", "qbittorrent", "sonarr", "automation", "bittorrent", "self-hosted", "torrent", "docker", "golang"]
stars: 136
forks: 7
openIssues: 6
closedIssues: 133
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2023-05-06T17:36:46Z"
lastCommitAt: "2026-12-18T22:18:20Z"
lastReleaseAt: "2023-08-07T23:48:01Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 44
maintainers: ["nuxencs", "dependabot[bot]", "ALMN1905"]
openGraphImageUrl: "https://opengraph.githubassets.com/329ccb6aa3846a13ea705cda876d9ace907d81f9ebf582a3e792ca002c31401a/nuxencs/seasonpackarr"
---

Get TV season packs without downloading the episodes you already have.

seasonpackarr finds season packs through [autobrr](https://github.com/autobrr/autobrr) announces or Prowlarr. It
**hardlinks** the episodes that your torrent client already has into the pack folder, then adds the pack to the
client. The client downloads only the missing episodes.

> **Important**
>
> Upgrading from v0.16.0? The configuration and the autobrr filter changed. Follow the
> [upgrade guide](https://github.com/nuxencs/seasonpackarr/blob/HEAD/docs/UPGRADE-v1.md) before you replace the service.

## How it works

1. **Candidate check**: seasonpackarr compares the release name with the episodes in your torrent client. A release
   that cannot be useful stops here, before any torrent download.
2. **Match**: seasonpackarr reads the torrent and finds the episode files on disk that it can reuse. This step changes
   nothing.
3. **Import**: seasonpackarr hardlinks the reusable episodes into the exact folder of the torrent and adds the pack to
   your client. The client checks the present files and downloads the rest.
