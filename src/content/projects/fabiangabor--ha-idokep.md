---
repo: "FabianGabor/HA-Idokep"
name: "HA-Idokep"
description: "Home Assistant Időkép weather integration"
readmeQualityOk: true
url: "https://github.com/FabianGabor/HA-Idokep"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["hacs", "hacs-integration", "home-assistant", "home-assistant-integration", "home-assistant-weather", "idokep", "weather-api"]
stars: 15
forks: 4
openIssues: 3
closedIssues: 20
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-07-01T13:55:57Z"
lastCommitAt: "2026-12-26T10:26:43Z"
lastReleaseAt: "2026-01-03T15:55:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 69
maintainers: ["FabianGabor", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b36f8e9607db1eb3290d19fd2888ebfd3cf28751fc66775cb19b0a04e256bd99/FabianGabor/HA-Idokep"
---

# Időkép Home Assistant integráció

Ez a Home Assistant egyéni integráció az [idokep.hu](https://www.idokep.hu) adatait hozza be: aktuális időjárást, óránkénti (36 órás) és napi (30 napos) előrejelzést, valamint az Időkép időjárási figyelmeztetéseit. Az adatok egy időjárás entitásban, szenzorokban, bináris szenzorokban, radarkamerákban és térképen jelennek meg.

Az Időkép nem kínál nyilvános API-t, ezért az integráció a nyilvános weboldalakat olvassa be (HTML feldolgozás). Felhasználói fiók vagy API kulcs nem kell.

## Képernyőképek

A képek egy bemutató irányítópultról készültek, amely az integráció entitásait mutatja egy budapesti helyszínnel. Az irányítópult nem része az integrációnak.

**36 órás előrejelzés:** az ég színe a napkeltét és a napnyugtát követi, a domborzat maga a hőmérsékleti görbe, a felhők és a köd az előre jelzett órájuknál látszanak. Lent a csapadék valószínűsége és a szélirány, alattuk a napi jelenségek, a legközelebbi észlelés, a sárga, narancs és piros figyelmeztetések, valamint a következő óra viharelőrejelzése.
