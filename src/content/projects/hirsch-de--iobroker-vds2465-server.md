---
repo: "Hirsch-DE/ioBroker.vds2465-server"
name: "ioBroker.vds2465-server"
description: "Empfänger von VdS2465-Meldungen"
readmeQualityOk: true
url: "https://github.com/Hirsch-DE/ioBroker.vds2465-server"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["alarm", "iobroker", "vds"]
stars: 11
forks: 12
openIssues: 5
closedIssues: 34
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2022-07-23T14:32:30Z"
lastCommitAt: "2026-12-28T12:14:03Z"
lastReleaseAt: "2026-09-17T08:55:59Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 89
undervaluedScore: 70
maintainers: ["github-actions[bot]", "dependabot[bot]", "Hirsch-DE"]
openGraphImageUrl: "https://opengraph.githubassets.com/7989b6965a18c6d520289ee53d6a08aaeb46a0b405fa29c5295dd1eb00f91cc6/Hirsch-DE/ioBroker.vds2465-server"
---

# ioBroker.vds2465-server

**Tests:** 

## vds2465-server adapter for ioBroker

Empfänger von VdS2465-Meldungen

Der Adapter empfängt Meldungen von Wählgeräten mit dem VdS2465-S2 Protokoll.
Dabei sind folgende Varianten möglich
1. bedarfsgesteuert unverschlüsselt
1. stehend unverschlüsselt
1. bedarfsgesteuert verschlüsselt (AES-128-Bit)
1. stehend verschlüsselt (AES-128-Bit)

Bei stehenden Verbindungen kann vom Adapter aus der Status von Eingängen und Ausgängen abgefragt, sowie bei Ausgängen der Zustand umgeschaltet werden.

Die Relais werden über die Adapter-Konfiguration als Objekt angelegt.

Es werden zusätzliche Inhalte wie
- Priorität
- Fehlermeldungen
- Testmeldung
- Datum und Uhrzeit
- Zeichenfolge
- Herstelleridentifikation
- Gerätemerkmale
- Transportdienstkennung
- Telegrammzähler

ausgewertet.

Von diesem Adapter wird auch das "Service Request" unterstützt, welches in einigen Wählgeräten auch beim alten VdS2465-Protokoll aktiviert werden kann.
