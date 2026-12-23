---
repo: "vjeantet/calendrier.de"
name: "calendrier.de"
description: "code source du site calendrier.de"
readmeQualityOk: true
url: "https://github.com/vjeantet/calendrier.de"
homepage: "https://calendrier.de"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [69, 22]
topics: ["calendar"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2013-04-25T19:44:34Z"
lastCommitAt: "2026-12-23T10:39:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 70
undervaluedScore: 77
maintainers: ["vjeantet", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/0935bc434cad3d0474624a57a6374fb1a32629d486cd23eb1e1d12ab0411e0a6/vjeantet/calendrier.de"
---

# calendrier.de
Le code source du site https://calendrier.sodadi.fr

## principe du site
- Afficher 6 mois de calendrier de manière basique.
- Personnaliser le contenu de chaque journée
- Imprimer sur une feuille A4 ou A3.
- KISS style ! "Keep It Simple Stupid"

### contraintes
Navigateurs récents uniquement (le CSS utilise grid, `color-mix()`, `:is()`).

## fonctions existantes
- affichage par défaut du mois en cours et des 5 mois suivants
- les jours ouvrés sont distinctement affichés
- les jours fériés sont nommés
- afficher 6 mois du calendrier à partir de n'importe quel mois de l'année.
