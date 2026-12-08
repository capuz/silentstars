---
repo: "KaHu85/HA-Hofman-Energy-Dashboard-avarma-heatpump"
name: "HA-Hofman-Energy-Dashboard-avarma-heatpump"
description: "Hofmann Energy - Avarma Wärmepumpen Dashboard für Home Assistant - Display clone with much more Features"
readmeQualityOk: true
url: "https://github.com/KaHu85/HA-Hofman-Energy-Dashboard-avarma-heatpump"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["dashboard", "hacs", "hacs-integration", "heatpump", "homeassistant", "modbus", "hofman-energy", "waermepumpe", "avarma", "heat-pump"]
stars: 21
forks: 4
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-19T21:35:19Z"
lastCommitAt: "2026-12-08T13:45:31Z"
lastReleaseAt: "2026-11-13T14:08:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 47
maintainers: ["KaHu85"]
openGraphImageUrl: "https://opengraph.githubassets.com/3da7102ff40114aba8bdc27fe06c6c3cc180bb3ddd97a80d223d7aa054a15e53/KaHu85/HA-Hofman-Energy-Dashboard-avarma-heatpump"
---

# Avarma R290 Wärmepumpe in Home Assistant

Komplette Einbindung einer **Avarma (Hofman Energy) R290 Monoblock-Wärmepumpe** in Home Assistant über Modbus/RS485. Es braucht kein ESPHome und keine Cloud: Ein RS485-Ethernet-Gateway hängt an der Wärmepumpe, Home Assistant liest und schreibt direkt.

### Getestete Anlage

| | |
|---|---|
| Wärmepumpe | **Avarma (Hofman Energy) R290 Monoblock, 9 kW, Version 3 (HE-AI-290-00-000V-V03)** |
| Hauptplatine, Modell (Register 4352) | 23557 (0x5C05) |
| Hauptplatine, Software (Register 4353 / 4615) | 1518 |
| Display-Software (Register 4616) | wird nicht über Modbus gemeldet (0) |
| Modbus | RTU, 9600 8N1, Slave 1, über COMM3 |
| Home Assistant | Core 2026.2 auf Raspberry Pi 5 |
