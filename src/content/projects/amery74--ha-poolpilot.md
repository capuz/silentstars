---
repo: "amery74/ha-poolpilot"
name: "ha-poolpilot"
description: "Smart pool monitoring, recommendations and equipment control for Home Assistant"
readmeQualityOk: true
url: "https://github.com/amery74/ha-poolpilot"
homepage: "https://pool-pilot.app"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [58, 42]
topics: ["custom-integration", "hacs", "home-assistant", "pool-automation", "swimming-pool"]
stars: 5
forks: 1
openIssues: 3
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-06-14T22:09:49Z"
lastCommitAt: "2026-12-14T10:01:51Z"
lastReleaseAt: "2026-07-25T03:49:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 28
maintainers: ["amery74", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef21b900658d074c9d6f1766c725f332ae8c4e0a428f256a86af7777914c2276/amery74/ha-poolpilot"
---

# Pool Pilot

**Pool Pilot** est une intégration Home Assistant pensée pour piloter, suivre et documenter l’entretien d’une piscine au quotidien.

Elle centralise les mesures de l’eau, calcule la filtration recommandée, suit les alertes, mémorise les tests bandelette, gère les produits du Pool House et expose des entités prêtes à être utilisées dans Lovelace.

## Points forts

- Filtration intelligente avec durée recommandée quotidienne.
- Mode auto intelligent avec suivi du cycle, heures réalisées et prochaine programmation.
- Analyse des paramètres d’eau : température, pH, chlore, ORP, TAC, TH, stabilisant, sel.
- Estimation du chlore libre à partir de l’ORP, du pH et de la température si aucun capteur chlore n’est disponible.
- Balance de Taylor, LSI, pHs, minF et interprétation de l’équilibre de l’eau.
- Carnet d’entretien et historique des mesures.
- Test bandelette avec sauvegarde persistante.
- Pool House : stock produits, seuils, recommandations et suivi des corrections.
- Notifications Pool Pilot : alertes, stock faible, batterie faible, rappel bandelette, résumé quotidien.
