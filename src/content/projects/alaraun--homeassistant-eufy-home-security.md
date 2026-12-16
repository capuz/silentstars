---
repo: "alaraun/homeassistant-eufy-home-security"
name: "homeassistant-eufy-home-security"
description: "eufy Security in Home Assistant: HomeBases, cameras, doorbells, smart locks, garage doors, lights and sensors. On your network where the device allows it, through eufy's cloud where it needs it."
readmeQualityOk: true
url: "https://github.com/alaraun/homeassistant-eufy-home-security"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["eufy", "eufy-security", "home-assistant", "homeassistant-custom-component", "home-assistant-marketplace"]
stars: 64
forks: 10
openIssues: 31
closedIssues: 46
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-10-06T07:19:53Z"
lastCommitAt: "2026-12-16T16:21:52Z"
lastReleaseAt: "2026-10-08T20:54:43Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 91
undervaluedScore: 37
maintainers: ["alaraun", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8795dcb53d22469a785af36b2eea699a76e12b54a499d08d20ce586eb7436ab/alaraun/homeassistant-eufy-home-security"
fundingLinks: ["KO_FI:https://ko-fi.com/alaraun"]
---

# Anker eufy Home Security for Home Assistant

Control of eufy Security HomeBases and the devices paired to them, and of standalone
eufy cameras: alarm panel, detections, camera stills, live video, pan/tilt presets,
lights and device settings.

Where a device allows it, Home Assistant talks to it directly on your network. The eufy
cloud is still used for sign-in, the device list and device keys; for detections from
standalone cameras and a HomeBase 2 (cloud push, when switched on); for a station that
Home Assistant cannot find on its own network and to wake a battery camera, both
through eufy's servers; and to connect a station the eufy app reaches only over WebRTC,
or to stream a camera it streams that way behind a HomeBase (experimental), through
eufy's signaling server. The protocol work is done by the
[`eufy-home-security`](https://pypi.org/project/eufy-home-security/) library
([source](https://github.com/alaraun/python-eufy-home-security)), which Home Assistant
installs automatically. Library bugs that show without Home Assistant go to [its issue
tracker](https://github.com/alaraun/python-eufy-home-security/issues).
