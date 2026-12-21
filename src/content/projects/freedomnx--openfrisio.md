---
repo: "FreedomNX/OpenFrisio"
name: "OpenFrisio"
description: "Module radio ESP32 Heltec LoRa (SX1262) pour piloter sa chaudière Frisquet"
readmeQualityOk: true
url: "https://github.com/FreedomNX/OpenFrisio"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [52, 24]
topics: ["chaudiere", "domotique", "eco", "frisquet", "ha", "home-assistant", "homeassistant", "integration", "radio", "visio"]
stars: 48
forks: 27
openIssues: 2
closedIssues: 29
watchers: 10
contributors: 17
recentReleases: 8
createdAt: "2025-10-09T09:14:18Z"
lastCommitAt: "2026-12-21T12:59:41Z"
lastReleaseAt: "2026-11-14T13:51:16Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 98
undervaluedScore: 63
maintainers: ["FreedomNX", "maresb", "jonathan-gtd"]
openGraphImageUrl: "https://opengraph.githubassets.com/b22ab65eddb23b4dfbcf5e14e00266108a77b9f4f8f6299fa7e249510e811cb9/FreedomNX/OpenFrisio"
---

# 🧠 OpenFrisio

Émulation du module **Frisquet Connect**, d'une **sonde extérieure** ou d'un **satellite d'ambiance** sur base **Heltec ESP32 WiFi LoRa 32 V3/V4/V4.3 (SX1262)** ou **LilyGo/TTGO LoRa32 V2.1 (SX1276, 868 MHz)**.
Ce projet permet à un ESP32 de dialoguer directement avec votre chaudière Frisquet,  
de récupérer les informations en temps réel et de les exposer à **Home Assistant via MQTT**.

Les notes intégrées au code sont décrites dans [CHANGELOG.md](https://github.com/FreedomNX/OpenFrisio/blob/HEAD/CHANGELOG.md).
L'[historique des versions publiées](https://github.com/FreedomNX/OpenFrisio/releases/latest/download/CHANGELOG.md)
est généré automatiquement et joint aux releases.

Les échanges avec la chaudière utilisent le mode **FSK à 868,96 MHz** des puces
radio, et non la modulation LoRa ni un réseau LoRaWAN. Les fonctions disponibles
dépendent du mode choisi et des données effectivement reçues de l'installation.

---
