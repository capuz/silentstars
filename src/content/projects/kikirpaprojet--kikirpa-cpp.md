---
repo: "KIKIRPAProjet/KIKIRPA-CPP"
name: "KIKIRPA-CPP"
description: "Implémentation des algorithmes et méthodes en C++ pour intégration logicielle"
readmeQualityOk: true
url: "https://github.com/KIKIRPAProjet/KIKIRPA-CPP"
language: "C++"
languages: ["C++"]
languagePcts: [97]
stars: 10
forks: 0
openIssues: 42
closedIssues: 78
watchers: 0
contributors: 20
recentReleases: 1
createdAt: "2026-10-06T12:16:48Z"
lastCommitAt: "2026-12-07T14:02:06Z"
lastReleaseAt: "2026-11-04T10:07:47Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 47
maintainers: ["mbartolas7", "Eva1248", "CCL04"]
openGraphImageUrl: "https://opengraph.githubassets.com/7371214212e95c21e2aa72541da929826a668b5aa614b454aa343a51a26fa3a0/KIKIRPAProjet/KIKIRPA-CPP"
---

# KIKIRPA-CPP

Logiciel d'assemblage (stitching) en C++ : il reconstruit une seule image d'une œuvre à partir de tuiles photographiées qui se recouvrent. Il est écrit en C++17, avec OpenCV, libtiff, ONNX Runtime et Qt 6.

Le travail est découpé en étapes (*steps*) enchaînées par un pipeline décrit en JSON :

```
import → appariement → positionnement → intensité → seamline → assemblage → export
```

**État (15/11/2026)** : toutes les étapes, de l'import à l'export, existent et s'enchaînent en ligne de commande. Le lien entre l'interface Qt et le calcul est en cours.

Un pipeline JSON se lance avec `build/<preset>/stitching --pipeline <script.json>` (ajouter `.exe` sous Windows), et se reprend après un échec avec `--resume`. Options, codes de sortie et reprise : [docs/core/Pipeline.md](https://github.com/KIKIRPAProjet/KIKIRPA-CPP/blob/HEAD/docs/core/Pipeline.md#lancer-un-pipeline). Les chemins peuvent contenir des caractères non ASCII (« œuvre_été », « 作品 »). Sans argument, `stitching` ouvre l'interface graphique.
