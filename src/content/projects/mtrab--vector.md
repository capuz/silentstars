---
repo: "MTrab/vector"
name: "vector"
description: "Home Assistant custom integration for Digital Dream Labs / Anki Vector with local control, camera feed, nav map camera, quick actions, and diagnostics."
readmeQualityOk: true
url: "https://github.com/MTrab/vector"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["anki-vector", "camera-stream", "digital-dream-labs", "grpc", "hacs", "home-assistant", "home-assistant-integration", "iot", "local-control", "python"]
stars: 11
forks: 4
openIssues: 3
closedIssues: 10
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2022-10-28T19:03:58Z"
lastCommitAt: "2027-01-01T11:43:00Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 73
maintainers: ["MTrab", "dependabot[bot]", "edgedalmacio"]
openGraphImageUrl: "https://opengraph.githubassets.com/db0e3651a0771a47ceb3d8d46d403752011e83776f422035e13f0fe96c49086c/MTrab/vector"
fundingLinks: ["CUSTOM:https://www.buymeacoffee.com/mtrab"]
---

# Digital Dream Labs Vector (Anki Vector) for Home Assistant

This custom integration connects your Vector robot to Home Assistant over your local network.

## What You Get

After setup, Home Assistant can expose data from Vector, including:

- Current activity (sleeping, moving, charging, etc.)
- Battery percentage and battery details
- Lifetime stats (days alive, trigger-word reactions, seconds petted, distance moved)
- Orientation and lift diagnostics
- Stimulation data (disabled by default)
- Master volume control (disabled by default)
- Eye color preset control (disabled by default)
- Locale, time format, temperature unit and button action (disabled by default; Alexa and available locales depend on robot firmware)
- Default location (e.g. `San Francisco, California`) and time zone (e.g. `Europe/London`) as text entities (disabled by default)
- Quick actions as buttons (sleep, go home, explore, listen for a beat, fetch cube)
- Vision camera entity (disabled by default)
- Nav map camera entity (disabled by default)
- Home Assistant actions/services:
  - `vector.say_text`
  - `vector.set_eye_color`
