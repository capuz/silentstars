---
repo: "KonvexInvestment/ibkr-steuer"
name: "ibkr-steuer"
description: "Anlage KAP 2025 aus IBKR Flex Query XML - laeuft im Browser, keine Installation noetig"
readmeQualityOk: true
url: "https://github.com/KonvexInvestment/ibkr-steuer"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 45
forks: 18
openIssues: 38
closedIssues: 57
watchers: 14
contributors: 4
recentReleases: 0
createdAt: "2026-03-25T09:41:59Z"
lastCommitAt: "2026-12-23T10:42:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 42
maintainers: ["KonvexInvestment", "hunkyukang", "Barneroo"]
openGraphImageUrl: "https://opengraph.githubassets.com/c718f7c59e8c6901f8c125658282d9b91fc5d0a34a45b544466e30e9a68ab6e4/KonvexInvestment/ibkr-steuer"
---

# IBKR Steuerbericht: Anlage KAP

Automatische Berechnung von Anlage KAP, KAP-INV und SO aus Interactive Brokers Flex Query XML-Exporten. Die Berechnung läuft komplett im Browser: keine Installation, kein Anwendungsserver, die hochgeladenen Kontodaten bleiben auf dem eigenen Rechner.

**[Jetzt starten](https://konvexinvestment.github.io/ibkr-steuer/)**

## Features

- **Steuervorschau im laufenden Jahr** mit geschätzter Reststeuer und Vergleich für offene Optionen und gängige Strategien wie Spreads, Butterflies, Iron Condors, Strangles und Box Spreads
- **Zwei-Töpfe-Berechnung** (Aktien vs. Sonstiges) gemäß §20 Abs. 6 EStG mit Aufschlüsselung nach Gattungen
- **EUR- und USD-Basiswährung**: USD-Konten werden mit Tageskursen (IBKR-Kurse aus dem Export, ergänzt um EZB-Referenzkurse) in EUR umgerechnet.
