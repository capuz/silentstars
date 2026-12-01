---
repo: "rmedranollamas/elecciones"
name: "elecciones"
description: "Experiments with demoscopic data"
readmeQualityOk: true
url: "https://github.com/rmedranollamas/elecciones"
language: "Python"
languages: ["Python", "Jinja"]
languagePcts: [78, 22]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-05-24T08:00:32Z"
lastCommitAt: "2026-12-01T21:44:59Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 83
undervaluedScore: 66
maintainers: ["rmedranollamas", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/498b01270506eecd17f1b0f56b7c650350886f741b90b7a2809e8603da19d289/rmedranollamas/elecciones"
---

# Elecciones España — Tracker Electoral y Predictor Probabilístico del Congreso (LOREG Art. 163)

Sistema estadístico completo para el **seguimiento demoscópico continuo y la predicción probabilística de escaños al Congreso de los Diputados**, calibrado fuera de muestra sobre las **seis convocatorias generales de 2015 a 2026 (`2015-D` .. `2026-N` · `312` carreras provinciales · `2.100` escaños)**, anclado en los resultados provinciales del **29 de noviembre de 2026 (29-N)** y compilado en un tablero editorial autónomo (`docs/index.html`).

> Por defecto (`--cycle next`), el modelo opera como **tracker electoral continuo** (*nowcast* "si hoy se celebraran elecciones", calibrando sesgos y precisión histórica con el mayor peso en el 29-N). Con `--cycle 2026-11 --as-of YYYY-MM-DD` se puede reproducir íntegramente la campaña del 29-N en cualquier fecha histórica.

---
