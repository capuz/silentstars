---
repo: "Igypop78/ai-energy"
name: "ai-energy"
description: "Home Assistant integrácia: plánovanie batérie a predaja elektriny podľa spotových cien (OKTE) a dvojtarify"
readmeQualityOk: true
url: "https://github.com/Igypop78/ai-energy"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [80, 20]
topics: ["battery", "energy", "hacs", "hacs-integration", "home-assistant", "home-assistant-integration", "solar"]
stars: 5
forks: 1
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-29T09:22:49Z"
lastCommitAt: "2026-12-17T10:20:28Z"
lastReleaseAt: "2026-10-30T20:26:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 43
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/249900496d25eecb6c173d5f1901325d58bf6e31510943da2eecb862dd4d3734/Igypop78/ai-energy"
---

# AI Energy

Integrácia pre [Home Assistant](https://www.home-assistant.io/), ktorá plánuje nabíjanie a predaj z domácej batérie
podľa spotových cien elektriny (OKTE a ďalšie) a dvojtarifného nákupu – s dôrazom na to, aby si **vždy videl,
čo sa deje a prečo**.

> ⚠️ **Vo vývoji.** Batériu riadi cez tvoj výber režimu meniča (po zapnutí *Batéria – riadenie*),
> nabíjanie auta po zapnutí *Auto – riadenie*. Predvolene obe len odporúčajú.

## Čo vie

**Ceny a tarifa**

| Entita | Popis |
|---|---|
| `sensor.ai_energy_ceny` | Ceny dnes + zajtra po 15 min (atribút `ceny`). **Záloha** – pri výpadku zdroja aj po reštarte HA ostanú posledné ceny. |
| `sensor.ai_energy_aktualna_cena` | Spotová cena aktuálneho 15-min slotu (€/MWh). |
| `binary_sensor.ai_energy_nizka_tarifa` | Zapnutý počas nízkej tarify (NT). |

**Plán batérie**
