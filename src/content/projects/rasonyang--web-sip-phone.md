---
repo: "rasonyang/web-sip-phone"
name: "web-sip-phone"
description: "Open-source Chrome extension for persistent WebRTC SIP connectivity, designed for AI-native call centers, CRM integration, and browser-based voice applications"
readmeQualityOk: true
url: "https://github.com/rasonyang/web-sip-phone"
homepage: "https://chromewebstore.google.com/detail/web-sip-phone/dkhaojcfjdcdpldokeokajkmambkbacp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 8
forks: 3
openIssues: 2
closedIssues: 11
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-08-12T00:30:23Z"
lastCommitAt: "2026-12-01T09:05:27Z"
lastReleaseAt: "2026-12-01T08:55:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 61
maintainers: ["rasonyang", "yangxionghui"]
openGraphImageUrl: "https://opengraph.githubassets.com/9065cc1dd264a24685e8f3e974a1b99cf441def65f2c6f50374dcedc9670104f/rasonyang/web-sip-phone"
---

# Web SIP Phone

A Chrome extension that maintains a WebRTC SIP voice link and shows a small draggable **headset
button** on configured business pages, with a status badge on its top-right corner. The badge
reports connection health only:

| Badge | Meaning | Tooltip |
| --- | --- | --- |
| **green** | registered and ready | `Voice ready` |
| **amber, pulsing** | connecting, registering, or reconnecting after a drop | `Connecting…` / `Reconnecting…` |
| **red** | a fault, or no runtime (not configured, no Allow Site tab) | `Registration failed`, `Voice connection lost`, `Microphone unavailable`, `Call audio failed`, `Not connected` |

Call activity never moves the badge: it tints the button itself indigo and says so in the tooltip
(`On a call`). State is never carried by colour alone — the same wording is on the button's tooltip
and `aria-label`, and the panel repeats every signal as a check / warning / cross shape.
