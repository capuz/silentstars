---
repo: "maxbanton/hass-deye-local"
name: "hass-deye-local"
description: "Home Assistant integration for Deye hybrid inverters over Bluetooth, locally through the WiBLE data logger"
readmeQualityOk: true
url: "https://github.com/maxbanton/hass-deye-local"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["battery", "ble", "bluetooth", "deye", "energy", "hacs", "hacs-integration", "home-assistant", "home-assistant-integration", "inverter"]
stars: 10
forks: 1
openIssues: 2
closedIssues: 8
watchers: 2
contributors: 2
recentReleases: 9
createdAt: "2026-09-30T11:51:03Z"
lastCommitAt: "2026-12-29T14:30:37Z"
lastReleaseAt: "2026-11-22T18:27:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 50
maintainers: ["maxbanton", "florianroulet"]
openGraphImageUrl: "https://opengraph.githubassets.com/dba148aaa21678b7e1c38620aaed46ef94c615cb4aff357bbcbf3d07c60e1dd4/maxbanton/hass-deye-local"
---

# Deye Local for Home Assistant

Home Assistant integration for Deye hybrid inverters that reads and controls the
inverter locally over Bluetooth, through the WiBLE data logger that is already plugged
into it. No cloud, no internet, no extra wiring.

> **Warning**
>
> This is an unofficial integration built on a protocol Deye does not document
> or support. It talks directly to equipment that controls high voltage and
> stores large amounts of energy. Use it at your own risk: the author accepts no
> responsibility for any damage to the inverter, batteries, other equipment or
> property, for injury, data loss, lost warranty or any other consequence of
> using it. See the [disclaimer](#disclaimer).

## Why this exists

Newer Deye data loggers (the WiBLE generation, firmware `DYDA_WiBLE_*`) close
their local Modbus ports: `8899` and `502` are shut, so the Solarman-based
integrations cannot connect, and there is no firmware rollback. That leaves the
Deye Cloud (data 3 to 5 minutes late, quota-limited) or extra hardware wired to
the inverter's RS485 port.
