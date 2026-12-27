---
repo: "Caligone/openqiara"
name: "openqiara"
description: "Open-source firmware replacement for Qiara home security cameras"
readmeQualityOk: true
url: "https://github.com/Caligone/openqiara"
homepage: "https://calig.one/openqiara/"
language: "Go"
languages: ["Go"]
languagePcts: [84]
stars: 41
forks: 9
openIssues: 14
closedIssues: 62
watchers: 8
contributors: 9
recentReleases: 0
createdAt: "2026-03-28T06:41:38Z"
lastCommitAt: "2026-12-27T16:45:40Z"
lastReleaseAt: "2026-06-25T16:55:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 47
maintainers: ["Caligone", "Leafgard", "MickaelViaud"]
openGraphImageUrl: "https://opengraph.githubassets.com/41e048386c1ba3d9a9a476add19767bbd0f9a5c198b7831ef3e9f82e110bfe91/Caligone/openqiara"
---

# OpenQiara

Un remplaçant 100% local de la couche applicative cloud des caméras de sécurité Qiara.

Qiara était une startup française d'alarme-caméra qui a coupé ses serveurs, laissant ses clients avec des appareils briqués. OpenQiara les remet en service en faisant tourner un petit daemon Go (`openqiarad`) directement sur la caméra, qui dialogue avec les capteurs 868 MHz existants et les expose à **Home Assistant** via MQTT.

```
┌──────────────┐      MQTT       ┌─────────────────────────────┐
│ Home         │◄───────────────►│ Caméra Qiara                │
│ Assistant    │  auto-discovery │                             │
│ + Alarmo     │                 │  openqiarad ──► MCU         │
└──────────────┘                 │            (UART, 868 MHz)  │
                                 └─────────────────────────────┘
```

`openqiarad` est lui-même la passerelle radio : le daemon constructeur `fbxhome` est arrêté au boot, et `openqiarad` pilote directement le MCU (appairage, heartbeat, crypto, bytecode des capteurs). Au premier démarrage, il importe les capteurs déjà appairés depuis `/data/fbxhome.xml.*` en gardant leurs IDs.

## Statut

**⚠️ Alpha — pas prêt pour la production.**
