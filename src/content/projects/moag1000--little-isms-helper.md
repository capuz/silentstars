---
repo: "moag1000/Little-ISMS-Helper"
name: "Little-ISMS-Helper"
description: "Open-Source ISMS für Multi-Framework-Compliance: ISO 27001:2022, BSI IT-Grundschutz, NIS-2, DORA, DSGVO/GDPR, TISAX. Multi-Tenant, 93 Annex-A-Controls, Risk-Engine, tamper-evidenter Audit-Trail. Symfony 7.4 / PHP 8.4."
readmeQualityOk: true
url: "https://github.com/moag1000/Little-ISMS-Helper"
language: "PHP"
languages: ["PHP"]
languagePcts: [74]
topics: ["audit-management", "audit-trail", "bsi-grundschutz", "compliance", "dora", "dsgvo", "gdpr", "grc", "information-security", "infosec"]
stars: 16
forks: 3
openIssues: 12
closedIssues: 95
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-11-05T08:14:21Z"
lastCommitAt: "2026-12-27T15:27:33Z"
lastReleaseAt: "2025-11-17T20:40:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 98
undervaluedScore: 68
maintainers: ["moag1000"]
openGraphImageUrl: "https://opengraph.githubassets.com/80571bca00dec5c4f9fd266403293c480d197d581d52c054c476282ab4a4a300/moag1000/Little-ISMS-Helper"
fundingLinks: ["GITHUB:https://github.com/moag1000"]
discussionCount: 1
---

# Little ISMS Helper

**Selbst gehostetes ISMS für ISO 27001, NIS2, DORA, TISAX, BSI IT-Grundschutz und DSGVO, gebaut für den DACH-Raum.**

[Quick Start](#quick-start) |
[Funktionen](#funktionen) |
[Screenshots](#screenshots) |
[Dokumentation](#dokumentation) |
[Unterstützen](#projekt-unterstützen) |
[Lizenz](#lizenz)

Little ISMS Helper ist eine Webanwendung, mit der Organisationen ihr Informationssicherheits-Managementsystem
führen: Assets, Risiken, Maßnahmen, Vorfälle, Audits, Notfallplanung und Datenschutz in einer Datenbank. Was
einmal erfasst ist, zählt für jede Norm, die dieselbe Anforderung stellt.

**Für wen:** IT-Leitung, QM-Beauftragte und ISBs in Organisationen mit etwa 10 bis 1.000 Beschäftigten, die ein ISMS
aufbauen oder von Tabellen umziehen wollen. Oberfläche auf Deutsch und Englisch, Betrieb auf dem eigenen Server.

```bash
docker run -d --name little-isms-helper -p 8080:80 \
  -v isms_data:/var/www/html/var \
  -v isms_uploads:/var/www/html/public/uploads \
  moag2000/little-isms-helper:latest
```
