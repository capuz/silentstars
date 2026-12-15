---
repo: "etalab-ia/codebox"
name: "codebox"
description: "Sandbox de R&D : backend OpenCode dans un conteneur isolé, piloté par le TUI natif (piste exécution distante pour Albert Code)"
readmeQualityOk: true
url: "https://github.com/etalab-ia/codebox"
language: "Go"
languages: ["Go"]
languagePcts: [89]
stars: 9
forks: 1
openIssues: 5
closedIssues: 332
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-09-08T14:29:11Z"
lastCommitAt: "2026-12-15T09:52:08Z"
lastReleaseAt: "2026-11-23T14:21:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 60
maintainers: ["benoitvx", "release-please-helper-iae[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9760ea6a909625691a13a519323b16f0767567ea1534a5b55b9ede7510a62da9/etalab-ia/codebox"
---

# codebox

> **Version bêta** : codebox s'utilise au quotidien, mais ses commandes et ses réglages peuvent encore changer.

codebox fait travailler un agent de code IA dans une machine virtuelle isolée, sur votre poste. L'agent ne voit qu'une copie filtrée de votre projet, sans vos secrets, et rien ne change dans votre dossier sans votre accord. codebox s'adresse aux agents publics qui découvrent le code avec l'IA comme à ceux qui utilisent déjà Claude Code et veulent un cadre plus sûr. Il fonctionne avec les modèles souverains d'[Albert API](https://albert.api.etalab.gouv.fr) et deux agents au choix : OpenCode et Pi.

## Installer

Sur macOS ou Linux, dans le dossier de votre projet :

```sh
cd mon-projet
curl -fsSL https://raw.githubusercontent.com/etalab-ia/codebox/main/scripts/install.sh | sh
```

Sous Windows, dans PowerShell :

```powershell
cd mon-projet
irm https://raw.githubusercontent.com/etalab-ia/codebox/main/scripts/install.ps1 | iex
```
