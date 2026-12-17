---
repo: "felipecrs/dahua-vto-on-home-assistant"
name: "dahua-vto-on-home-assistant"
description: "My personal Dahua VTO doorbell setup in Home Assistant, with no VTH or cloud dependency."
readmeQualityOk: true
url: "https://github.com/felipecrs/dahua-vto-on-home-assistant"
language: "Shell"
languages: ["Shell", "TypeScript"]
languagePcts: [76, 24]
topics: ["dahua", "doorbell", "home-assistant"]
stars: 123
forks: 11
openIssues: 3
closedIssues: 24
watchers: 12
contributors: 1
recentReleases: 0
createdAt: "2024-05-26T15:39:35Z"
lastCommitAt: "2026-12-17T05:26:48Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 94
undervaluedScore: 26
maintainers: ["felipecrs"]
openGraphImageUrl: "https://opengraph.githubassets.com/7543795f040ae5f4e0c7dc4d8763df6faf7b16c84cb8c14521d51913cd194f72/felipecrs/dahua-vto-on-home-assistant"
fundingLinks: ["GITHUB:https://github.com/felipecrs"]
---

# Dahua VTO on Home Assistant

My personal Dahua VTO doorbell setup in Home Assistant, with no VTH or cloud dependency.

## Demos

### The card when the doorbell is ringing

https://github.com/user-attachments/assets/cef14806-f0c4-4c4b-a5e0-5cdcab07ff95

### The card when the doorbell is not ringing

https://github.com/user-attachments/assets/0cc0a9d8-984f-4946-a7a1-14fab96c9920

### The card in a tablet, combined with phone and TV notifications

The card on this demo is slighty outdated.

https://github.com/felipecrs/dahua-vto-on-home-assistant/assets/29582865/3aa5be77-995b-4858-91db-e60be104a70e

## Goals

- No cloud services (no Dahua app)
- No VTH (indoor station)
- No communication over SIP
- Use Home Assistant for notifications
- Use Home Assistant for 2-way audio communication (accepting the call, talking to the visitor)
- Use Frigate for object detection of the doorbell camera
- Use Frigate for recording of the doorbell camera

While my own setup is working fine, this guide is work in progress, but I plan to explain every bit of it (even if just to myself).
