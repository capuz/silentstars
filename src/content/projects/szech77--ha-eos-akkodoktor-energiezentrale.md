---
repo: "szech77/HA_EOS_Akkodoktor_Energiezentrale"
name: "HA_EOS_Akkodoktor_Energiezentrale"
description: "Home Assistant integration for Akkudoktor EOS with solar surplus EV charging, battery control and energy dashboards."
readmeQualityOk: true
url: "https://github.com/szech77/HA_EOS_Akkodoktor_Energiezentrale"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["energy-management", "ev-charging", "hacs", "home-assistant", "solar-energy", "akkudoktor-eos"]
stars: 9
forks: 2
openIssues: 4
closedIssues: 11
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-11-08T20:09:17Z"
lastCommitAt: "2026-12-16T14:46:51Z"
lastReleaseAt: "2026-11-11T15:15:36Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 57
maintainers: ["szech77", "dependabot[bot]", "rafasalsa75"]
openGraphImageUrl: "https://opengraph.githubassets.com/cebf11f395b4e6d21d5afd519f072468aa9c97c46753d7e62f0a1bbc786e216a/szech77/HA_EOS_Akkodoktor_Energiezentrale"
fundingLinks: ["GITHUB:https://github.com/szech77"]
discussionCount: 2
---

# EOS Energiezentrale

Victron-Anlagen über die offizielle **Victron GX**-Integration oder
**Victron Venus MQTT / HACS** anbinden:
[Plugin einrichten](https://github.com/szech77/HA_EOS_Akkodoktor_Energiezentrale/blob/HEAD/docs/VICTRON.md) (Messwerte und optionale ESS-Mode-2-Steuerung).
Alternativ [Victron GX direkt über Modbus TCP](https://github.com/szech77/HA_EOS_Akkodoktor_Energiezentrale/blob/HEAD/docs/VICTRON_MODBUS.md) anbinden,
ohne zusätzliche Victron-Integration oder HA-Sensoren.

HACS-Custom-Integration für Akkudoktor EOS mit animiertem Stromfluss, Prognosen,
Speichersteuerung und PV-Überschussladen. Ab Version **0.2.0** läuft die
Energiezentrale direkt in Home Assistant. Der EOS-Server bleibt ein separater Dienst.

## Einblick in die Oberfläche

Die Screenshots von Übersicht, Diagrammen und Auswertungen sind Aufnahmen einer
**echten Anlage** (Stand 24. November 2026). Einstellungen und EOS-Assistent zeigen
weiterhin **synthetische Beispieldaten**. Sichtbare Geräte und Prognosen hängen von
der eigenen Konfiguration und den verfügbaren Daten ab.
[Details zu den Aufnahmen](https://github.com/szech77/HA_EOS_Akkodoktor_Energiezentrale/blob/HEAD/docs/screenshots/README.md).
