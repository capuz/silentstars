---
repo: "Porssari/Shelly-client"
name: "Shelly-client"
description: "Porssari client scripts for Shelly devices"
readmeQualityOk: true
url: "https://github.com/Porssari/Shelly-client"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-03-30T20:20:49Z"
lastCommitAt: "2026-12-28T16:15:38Z"
lastReleaseAt: "2023-03-30T20:46:07Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 46
maintainers: ["tuokiv"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f2f94fc0f03f375ac24e647c010d8273ecec948bbd2b18b5a730f70ae11a6fc/Porssari/Shelly-client"
---

# Pörssärin Shelly-ohjausskripti 2.0

[Ohjausskripti](https://github.com/Porssari/Shelly-client/blob/HEAD/release/porssari-main-script.js) hakee Pörssäristä kanavakohtaiset aikataulut ja kytkee Shellyn releet niiden mukaan. Voit muuttaa ohjausasetuksia Pörssärissä muokkaamatta skriptiä.

## Käyttöönotto

Tarvitset skriptejä tukevan Shelly-laitteen, jossa on laiteohjelmisto 1.0.3 tai uudempi.

1. Lisää Shelly Pörssärin laitehallintaan ja määritä ohjattavien kanavien asetukset. Katso [Pörssärin käyttöönotto-ohjeet](https://docs.porssari.fi/).
2. Kopioi [ohjausskriptin lähdekoodi](https://github.com/Porssari/Shelly-client/blob/HEAD/release/porssari-main-script.js) Shellyn skriptieditoriin ja tallenna se.
3. Käynnistä skripti ja ota automaattinen käynnistys käyttöön, jotta ohjaus jatkuu myös sähkökatkon jälkeen.
4. Tarkista skriptin lokista versio `Shelly-2.0` ja ensimmäisen onnistuneen haun ilmoitus `Get controls successful. Code 200.`
