---
repo: "ablyler/home-assistant-bradford-white-connect"
name: "home-assistant-bradford-white-connect"
description: "Home Assistant Component for managing water heaters via Bradford White Connect"
readmeQualityOk: true
url: "https://github.com/ablyler/home-assistant-bradford-white-connect"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["custom-component", "home-assistant"]
stars: 19
forks: 10
openIssues: 2
closedIssues: 14
watchers: 4
contributors: 8
recentReleases: 0
createdAt: "2024-02-08T21:14:44Z"
lastCommitAt: "2026-12-29T13:39:25Z"
lastReleaseAt: "2024-02-11T03:48:06Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 91
undervaluedScore: 49
maintainers: ["ablyler", "dependabot[bot]", "frenck"]
openGraphImageUrl: "https://opengraph.githubassets.com/c081c4fca8f09dde206fdc7017aaa837d986b15424d06253462b7f7bb2592d1c/ablyler/home-assistant-bradford-white-connect"
---

# home-assistant-bradford-white-connect

This custom component for Home Assistant adds support for managing your water heater via the **Bradford White Connect** platform.

> **Note**
>
> This integration only supports accounts and water heaters that use the **Bradford White Connect** app (Ayla Networks platform). Water heaters that use the **Bradford White Wave** app (such as newer AeroTherm G2 units with built-in Wi-Fi) use a different platform and are not supported.

## What's new in 0.2.15

Version 0.2.15 expands the integration's telemetry, diagnostics, and
device controls. It also reports the appliance's live operating mode via
`current_heat_mode` and exposes `user_heat_mode` as a separate **Requested
heat mode** diagnostic sensor. The requested and actual modes can differ.

Sensor values are device-pushed telemetry. If the appliance loses power or
network connectivity, values can remain at their last reported state; the
cloud-reported `connection_status` is informational only.
