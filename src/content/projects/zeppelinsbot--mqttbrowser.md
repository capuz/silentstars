---
repo: "ZeppelinsBot/MQTTBrowser"
name: "MQTTBrowser"
description: "Free open-source Android MQTT client, MQTT Explorer alternative with topic tree browser, message history, and JSON highlighting. Material 3 design, Kotlin/Jetpack Compose."
readmeQualityOk: true
url: "https://github.com/ZeppelinsBot/MQTTBrowser"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "apk", "foss", "github-releases", "iiot", "iot", "jetpack-compose", "kotlin", "mqtt", "mqtt-client"]
stars: 9
forks: 1
openIssues: 1
closedIssues: 8
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-08-01T19:50:50Z"
lastCommitAt: "2026-12-27T16:42:55Z"
lastReleaseAt: "2026-08-02T13:08:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 37
maintainers: ["ZeppelinsBot", "noreply", "Verlintas"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab539963a227cbeed10519b5b36792bab87dbeaa8e50b8089fe470deeb8ae55c/ZeppelinsBot/MQTTBrowser"
---

# MQTT Browser

A native Android MQTT client that provides a structured topic browser with message history.

Inspired by [MQTT Explorer](https://github.com/thomasnordquist/MQTT-Explorer) by Thomas Nordquist — reimplemented as a native Android app.

## Features

- **Topic Tree** — Hierarchical, collapsible view of all MQTT topics (auto-subscribes to `#`)
- **Branch Statistics** — Parent nodes show record count and total message count across child topics
- **Message History** — Tap any topic to view the message log with timestamps and delta time between messages
- **Live Updates** — New messages appear in real-time
- **JSON Pretty-Print** — JSON payloads formatted with 2-space indentation
- **JSON Diff Mode** — Changed values highlighted in green, unchanged dimmed; toggleable
- **Image Rendering** — JPEG, PNG, GIF, BMP, WebP auto-detected from raw MQTT bytes
- **Expand / Collapse** — Long messages truncated to 8 lines with tap-to-expand
- **Search & Filter** — Filter the topic tree by name
- **MQTT Publish** — Send messages to any topic with QoS (0/1/2) and retain flag; topic pre-filled from detail view
- **Subscribe / Unsubscribe** — Add wildcard subscriptions (e.g.
