---
repo: "gregopl/PGE-Dystrybucja-Outages"
name: "PGE-Dystrybucja-Outages"
description: "PL | Niestandardowa integracja dla Home Assistant pobierająca planowane/aktywne przerwy w dostawie prądu dla wybranej miejscowości + ulicy z PGE Dystrybucja. EN | Custom integration for Home Assistant that fetches planned/active power outages for a selected city + street from PGE Dystrybucja."
readmeQualityOk: true
url: "https://github.com/gregopl/PGE-Dystrybucja-Outages"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 47
forks: 5
openIssues: 2
closedIssues: 7
watchers: 3
contributors: 3
recentReleases: 5
createdAt: "2025-10-09T07:58:25Z"
lastCommitAt: "2026-12-29T00:10:35Z"
lastReleaseAt: "2026-12-29T00:12:48Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 71
undervaluedScore: 35
maintainers: ["gregopl", "m2teusz", "madox398"]
openGraphImageUrl: "https://opengraph.githubassets.com/52f8da3358382d976d016a2d3a915078b20c7017b7e1161338a75656a3b52bc4/gregopl/PGE-Dystrybucja-Outages"
---

# PGE Dystrybucja Wyłączenia | PGE Dystrybucja Outages

## 🇵🇱 PL (Polski)

Integracja dla Home Assistanta pobiera z PGE Dystrybucja informacje o awariach i planowanych wyłączeniach. Możesz monitorować wiele lokalizacji. Każda ma osobny sensor i może korzystać ze wspólnego kalendarza lokalnego.

### Aktualizacja do [0.2.0](https://github.com/gregopl/PGE-Dystrybucja-Outages/releases/tag/v0.2.0)

Zainstaluj aktualizację i **uruchom ponownie Home Assistant**. Samo przeładowanie wpisu nie wczyta nowego kodu. Zachowaj skonfigurowane adresy i kalendarz.

Adresy dodane w wersji 0.1.6 lub starszej nadal obejmują całą wybraną miejscowość lub ulicę. Jeśli korzystasz z bety, zapisane numery domów zostaną zachowane. Aby dodać numer, otwórz menu **⋮** przy wpisie integracji i wybierz **Skonfiguruj ponownie**. Wyczyszczenie pola przywraca poprzedni zakres. Identyfikator encji i wcześniejsze wydarzenia w kalendarzu pozostają bez zmian.

### Jak działa numer domu

| Ulica | Numer domu | Zakres |
|---|---|---|
| pominięta | pusty | Cała miejscowość |
| pominięta | `20` | Dom 20 z adresem bez nazwy ulicy |
| Lipowa | pusty | Cała ul. Lipowa |
| Lipowa | `20` | Dom 20 przy ul. Lipowej |
