---
repo: "W00D00/home-assistant-elero"
name: "home-assistant-elero"
description: "Elero Centero component"
readmeQualityOk: true
url: "https://github.com/W00D00/home-assistant-elero"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["blinds", "custom-component", "hacs", "home-assistant", "homeassistant", "homeassistant-custom-component", "homeassistant-integration"]
stars: 48
forks: 18
openIssues: 4
closedIssues: 32
watchers: 19
contributors: 11
recentReleases: 3
createdAt: "2018-06-16T21:24:22Z"
lastCommitAt: "2026-12-02T09:27:29Z"
lastReleaseAt: "2026-12-01T14:41:25Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 93
undervaluedScore: 58
maintainers: ["claude", "W00D00", "r00tat"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ca005781fd94230a7f1ae4e938c26ddcb9a4a2f4d6353767213c8799361a2a1/W00D00/home-assistant-elero"
---

# Elero for Home Assistant

A [Home Assistant](https://www.home-assistant.io/) custom integration for the
[Elero](https://www.elero.com) Centero Transmitter Stick. It controls Elero radio
receivers such as venetian blinds, roller shutters, awnings, interior shading and
rolling doors.

- Set up in the Home Assistant UI, with automatic discovery of a plugged-in stick
- USB stick or a stick on another machine over the network (ser2net)
- Up, down, stop, intermediate position and ventilation / tilting position
- A state sensor per cover with the raw Elero state (e.g. blocked, overheated)
- Optional buttons per cover for the ventilation and intermediate positions, for
  dashboards and voice assistants ([Position buttons](#position-buttons))
- Experimental: Elero switching and dimming receivers as lights ([Lights](#lights-experimental))
- Fast state updates while a cover moves, adjustable polling interval
- Several sticks, so more than 15 channels
- Automatic import of an existing YAML configuration from version 3.x
- English, German, French and Hungarian texts; more languages are easy to add ([Translations](#translations))

---
