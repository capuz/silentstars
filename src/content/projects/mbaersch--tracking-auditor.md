---
repo: "mbaersch/tracking-auditor"
name: "tracking-auditor"
description: "Node.js toolkit for automated tagging & consent audits using Playwright"
readmeQualityOk: true
url: "https://github.com/mbaersch/tracking-auditor"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 15
forks: 6
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-02-23T09:44:47Z"
lastCommitAt: "2026-12-29T12:00:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 64
maintainers: ["mbaersch", "claude", "mosenturm"]
openGraphImageUrl: "https://opengraph.githubassets.com/751bac52122692eda7b61f85017761531660e52a9038ae8ced6f8b972371c92d/mbaersch/tracking-auditor"
---

# Tracking Auditor

Node.js-Toolkit zur automatisierten Analyse von Tracking-Setups auf Websites. Erfasst dataLayer-Events, Netzwerk-Requests, Cookies und localStorage in verschiedenen Consent-Zustaenden und generiert strukturierte Markdown-Reports.

Vier Hauptfunktionen:

1. **[CMP einlernen](#1-cmp-einlernen)** -- Consent-Banner-Selektoren interaktiv erfassen und speichern
2. **[Audit durchfuehren](#2-audit-durchfuehren)** -- Tracking-Setup einer Website analysieren (Pre-Consent, Post-Accept, Post-Reject, E-Commerce)
3. **[Tracking-Vergleich](#3-tracking-vergleich-comparejs)** -- Zwei Setups gegeneinander vergleichen (z.B. Live vs. sGTM)
4. **[Asynchroner Flow-Vergleich](#4-asynchroner-flow-vergleich-har-basiert)** -- Einen Checkout-Flow ueber die Zeit vergleichen (Baseline vorher, Delta nachher), inkl. PII-Nachweis pro Vendor

Die CMP-Bibliothek erkennt aktuell **123 Consent-Banner und CMPs** automatisch (Accept/Reject-Selektoren in [`cmp-library.json`](https://github.com/mbaersch/tracking-auditor/blob/HEAD/cmp-library.json)) -- siehe [Changelog](#changelog) zum Wachstum.
