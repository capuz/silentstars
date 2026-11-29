---
repo: "PrijsProfeet/supermarkt-api"
name: "supermarkt-api"
description: "Supermarktaanbiedingen van 20+ ketens in Nederland, België en Duitsland via één REST-API — OpenAPI-spec, voorbeelden en changelog"
readmeQualityOk: true
url: "https://github.com/PrijsProfeet/supermarkt-api"
homepage: "https://www.prijsprofeet.nl/api"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["grocery", "netherlands", "openapi", "price-comparison", "rest-api", "supermarket", "belgium", "germany", "albert-heijn", "aldi"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 6
createdAt: "2026-08-09T06:04:27Z"
lastCommitAt: "2026-11-29T12:21:57Z"
lastReleaseAt: "2026-09-04T07:51:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 51
maintainers: ["birdmeister"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1328491648/694d1a12-ffc8-4375-843d-885839190bf5"
discussionCount: 0
---

# Supermarkt-API

**Nederlands** · [English](https://github.com/PrijsProfeet/supermarkt-api/blob/HEAD/README.en.md)

Wekelijkse **supermarktaanbiedingen van meer dan twintig Nederlandse en Belgische
ketens**, en van Aldi Süd, Aldi Nord, Netto en Denns in Duitsland, via één REST-API, elke nacht ververst. Dit is
de publieke documentatie, OpenAPI-specificatie en voorbeeldcode bij de API van [PrijsProfeet](https://www.prijsprofeet.nl).

Geen enkele Nederlandse of Belgische supermarkt biedt een officiële publieke API. Deze wel — en
het grootste deel ervan werkt **zonder key en zonder registratie**.

```bash
curl -H 'User-Agent: MijnApp/1.0 (jij@voorbeeld.nl)' \
  'https://www.prijsprofeet.nl/api/v1/search?q=koffie&page_size=5'
```

Belgische aanbiedingen haal je met dezelfde API en dezelfde key bij
`https://www.prijsprofeet.be/api/v1/…`: de host bepaalt het land. Duitse aanbiedingen
staan op `https://www.prijsprofeet.de/api/v1/…`, voorlopig van Aldi Süd, Aldi Nord, Netto en Denns (zie
[Ketens](#ketens)).
