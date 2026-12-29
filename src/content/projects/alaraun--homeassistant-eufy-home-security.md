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
stars: 82
forks: 14
openIssues: 29
closedIssues: 61
watchers: 1
contributors: 8
recentReleases: 10
createdAt: "2026-10-06T07:19:53Z"
lastCommitAt: "2026-12-29T10:29:21Z"
lastReleaseAt: "2026-10-08T20:54:43Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 93
undervaluedScore: 37
maintainers: ["alaraun", "github-actions[bot]", "screamerbg"]
openGraphImageUrl: "https://opengraph.githubassets.com/f98a7bbab2dc23a10479c8ddf2f9935ceac5e433df0605f347fc38ebf0eabc09/alaraun/homeassistant-eufy-home-security"
fundingLinks: ["KO_FI:https://ko-fi.com/alaraun"]
---

# Anker eufy Home Security for Home Assistant

Control of eufy Security HomeBases and the devices paired to them, and of standalone
eufy cameras: alarm panel, detections, camera stills, live video, pan/tilt presets,
lights and device settings.

Where a device allows it, Home Assistant talks to it directly on your network. The eufy
cloud is still used for sign-in, the device list and device keys; for detections from
standalone cameras and a HomeBase 2 (cloud push, when switched on); for a station that
Home Assistant cannot find on its own network and to wake a battery camera, both through
eufy's servers; and to connect a station, or a camera, doorbell or lock on its own, that
the eufy app reaches only over WebRTC, or to stream a camera it streams that way behind
a HomeBase (experimental), through eufy's signaling server and, where no direct
connection comes up, its relay. The protocol work is done by the
[`eufy-home-security`](https://pypi.org/project/eufy-home-security/) library
([source](https://github.com/alaraun/python-eufy-home-security)), which Home Assistant
installs automatically.
