---
repo: "nethesis/ns8-nethvoice"
name: "ns8-nethvoice"
description: "NethVoice: an Asterisk based PBX"
readmeQualityOk: true
url: "https://github.com/nethesis/ns8-nethvoice"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [34]
stars: 9
forks: 11
openIssues: 1
closedIssues: 107
watchers: 8
contributors: 26
recentReleases: 0
createdAt: "2022-02-14T15:17:45Z"
lastCommitAt: "2026-12-16T08:43:49Z"
lastReleaseAt: "2025-01-16T09:58:09Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 80
maintainers: ["renovate[bot]", "edospadoni", "Stell0"]
openGraphImageUrl: "https://opengraph.githubassets.com/3be77224df4ff5b07b77f0066c507f69fd3057e9a9a7d8873010b87008475607/nethesis/ns8-nethvoice"
---

# NethVoice

NethVoice porting to NethServer 8

## Install

Instantiate the module with:

    add-module ghcr.io/nethesis/nethvoice:latest 1

The output of the command will return the instance name.
Output example:

    {"module_id": "nethvoice1", "image_name": "nethvoice", "image_url": "ghcr.io/nethserver/nethvoice:latest"}

### Call recordings on an additional disk

The `spool` volume (call recordings, voicemail and the other Asterisk spool files) is listed in the `org.nethserver.volumes` image label: when the node has an additional disk, the Software Center asks where to store it at install, restore and clone time. From the command line, pass the base path printed by `volumectl list-base-paths`:

    api-cli run add-module --data '{"image":"ghcr.io/nethesis/nethvoice:latest","node":1,"volumes":{"spool":"/mnt/disk00"}}'
