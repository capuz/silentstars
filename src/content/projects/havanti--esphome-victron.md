---
repo: "havanti/esphome-victron"
name: "esphome-victron"
description: "ESPHome Custom-Components für Victron BLE-Geräte (SmartShunt, MPPT, Phoenix, Orion, …) — nur ESP-IDF"
readmeQualityOk: true
url: "https://github.com/havanti/esphome-victron"
language: "C++"
languages: ["C++"]
languagePcts: [80]
topics: ["ble", "bluetooth", "esp-idf", "esp32", "esphome", "home-assistant", "mppt", "smartshunt", "victron", "wohnmobil"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-30T14:33:40Z"
lastCommitAt: "2026-12-02T09:25:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 75
undervaluedScore: 27
maintainers: ["havanti"]
openGraphImageUrl: "https://opengraph.githubassets.com/9833b4689835e85b0852d68f0e70ebcdb979793bdcae64dfccbbda780b720eb2/havanti/esphome-victron"
fundingLinks: ["CUSTOM:https://paypal.me/rzaenger"]
---

# ESPHOME-VICTRON

[Geräte](#unterstützte-geräte) • [Schnellstart](#schnellstart) • [Bind-Keys](#bind-keys-auslesen) • [Beispiel](#beispielkonfiguration) • [FAQ](#faq)

🇩🇪 Deutsch | [🇬🇧 English](https://github.com/havanti/esphome-victron/blob/HEAD/README.en.md)

> **Hinweis:** Dieses Repository steht in keiner Verbindung zu Victron Energy und ist
> nicht offiziell genehmigt. Nutzung auf eigene Gefahr.

---

## Schnellstart

1. **ESP32 vorbereiten** → ein BLE-fähiges Board (z.B. [M5Stack Atom Lite](https://docs.m5stack.com/en/core/ATOM%20Lite)) im Empfangsbereich der Victron-Geräte
2. **Bind-Keys auslesen** → in der VictronConnect-App pro Gerät ([Anleitung unten](#bind-keys-auslesen))
3. **YAML zusammenstellen** → siehe [Beispielkonfiguration](#beispielkonfiguration); MAC + Bind-Key über `!secret` einbinden
4. **Flashen** → `esphome run victron.yaml`

---
