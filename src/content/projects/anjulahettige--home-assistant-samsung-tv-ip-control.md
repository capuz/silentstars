---
repo: "anjulahettige/home-assistant-samsung-tv-ip-control"
name: "home-assistant-samsung-tv-ip-control"
description: "Local Home Assistant integration for Samsung Consumer IP Control, with exact HDMI selection and optional Harmony and text input."
readmeQualityOk: true
url: "https://github.com/anjulahettige/home-assistant-samsung-tv-ip-control"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["hacs", "harmony", "home-assistant", "home-assistant-custom-component", "home-automation", "local-control", "samsung-tv"]
stars: 8
forks: 2
openIssues: 1
closedIssues: 4
watchers: 2
contributors: 2
recentReleases: 5
createdAt: "2026-08-16T14:24:03Z"
lastCommitAt: "2026-12-29T17:38:13Z"
lastReleaseAt: "2026-12-27T04:30:43Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 55
maintainers: ["dependabot[bot]", "anjulahettige", "maboehm"]
openGraphImageUrl: "https://opengraph.githubassets.com/42cd9ea02cf779b4d3c06905427040b513a017cea497600d5c75a91258a37e4e/anjulahettige/home-assistant-samsung-tv-ip-control"
---

# Samsung TV IP Control for Home Assistant

A local Home Assistant custom integration for Samsung TVs that expose Samsung's HTTPS JSON-RPC Consumer IP Control service on port `1516`. It provides direct TV control, exact HDMI selection, a focused remote card, and optional Logitech Harmony and Samsung text-input support.

I created this integration for my own living-room setup after needing reliable local control that matched the way I use Home Assistant and Harmony. That personal need grew into the integration shared here for owners of compatible Samsung TVs.

## When this integration is useful

Home Assistant's built-in [Samsung Smart TV integration](https://www.home-assistant.io/integrations/samsungtv/) supports a broad range of Samsung TVs and covers common power, volume, source, playback, remote, discovery, and diagnostic features. It remains the best starting point for most Samsung TV installations.

Samsung TV IP Control focuses on TVs with Consumer IP Control available on port `1516`. Choose it when the setup needs one or more of these capabilities:
