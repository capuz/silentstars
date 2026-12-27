---
repo: "xez7082/health-dashboard-card"
name: "health-dashboard-card"
description: "Une carte Home Assistant (Lovelace) hautement personnalisable pour le suivi de la santé de deux personnes. Conçue pour offrir une visualisation moderne et intuitive de vos données biométriques (poids, pas, IMC, etc.)."
readmeQualityOk: true
url: "https://github.com/xez7082/health-dashboard-card"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["custom-card", "hacs", "health", "home-assistant", "lovelace"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-02-11T19:34:45Z"
lastCommitAt: "2026-12-27T15:29:15Z"
lastReleaseAt: "2026-12-27T08:32:51Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 36
maintainers: ["claude", "xez7082"]
openGraphImageUrl: "https://opengraph.githubassets.com/7be5ef773cb91817f70fdb4737d73c879328a3ec61c0daa4c678c76dcfe2e99e/xez7082/health-dashboard-card"
fundingLinks: ["CUSTOM:https://www.paypal.me/xez7082"]
---

# 📊 Health Dashboard Card

Une carte **Home Assistant** pour suivre la santé, la forme, le sommeil, la nutrition et le poids d'une ou plusieurs personnes.

*Données fictives.*

## Fonctions

- Autant de profils que nécessaire, avec un bouton par personne.
- Capteurs rangés automatiquement par section.
- Suivi du poids vers un objectif, en perte comme en prise de poids.
- Un appui sur une valeur ouvre son historique.
- Éditeur visuel avec choix des capteurs, des icônes et des couleurs dans des listes.
- Textes de 12 px au minimum, fort contraste, zones tactiles de 48 px.
- S'adapte au téléphone, à la tablette et à l'ordinateur.

## Installation

### Avec HACS

1. HACS → menu ⋮ → **Dépôts personnalisés**.
2. Ajoutez `https://github.com/xez7082/health-dashboard-card`, type **Tableau de bord**.
3. Installez **Health Dashboard Card**, puis rechargez la page.

### À la main

1. Copiez `health-dashboard-card.js` dans `/config/www/`.
2. Paramètres → Tableaux de bord → ⋮ → Ressources : ajoutez `/local/health-dashboard-card.js`, type **Module JavaScript**.

## Configuration

Ajoutez la carte depuis le tableau de bord : tout se règle dans l'éditeur visuel.

En YAML :
