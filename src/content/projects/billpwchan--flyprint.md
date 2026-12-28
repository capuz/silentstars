---
repo: "billpwchan/flyprint"
name: "flyprint"
description: "Every flight you’ve taken, on one globe. Replay any flight, and follow gates and delays for the next one. With open data on the world’s airline flights since 2023."
readmeQualityOk: true
url: "https://github.com/billpwchan/flyprint"
homepage: "https://flyprint.org/?ref=gh-about"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["aviation", "data-visualization", "flight-log", "flights", "globe", "maplibre", "self-hosted", "travel", "travel-map", "year-in-review"]
stars: 52
forks: 3
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-22T04:09:55Z"
lastCommitAt: "2026-12-28T12:17:18Z"
lastReleaseAt: "2026-12-26T18:21:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 32
maintainers: ["billpwchan"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1467200187/ae49313d-c574-46ef-82bd-3ca080a83577"
---

Enter a flight number, or where you flew from and to, and choose the date. Past flights can be imported all at once from screenshots, e-tickets, a spreadsheet, or an export from Flighty, Flightradar24 or OpenFlights. [No account needed](https://flyprint.org/import?ref=gh-readme).

## Open flight data

[`sky/`](https://github.com/billpwchan/flyprint/blob/HEAD/sky/README.md) covers airline flights picked up by receivers around the world since 17 February 2023. Look up when a flight actually left and landed, which aircraft flew it, and the route it took. No API key, account or installation needed.

```console
$ python3 sky/find.py LH454 2026-12-24 --path lh454.geojson

DLH454 FRA-SFO   D-AIXE   A359
  left   2026-12-24 10:30  Frankfurt
  landed 2026-12-24 12:53  San Francisco
  way    1,726 points in lh454.geojson
```

## How it works

[HOW.md](https://github.com/billpwchan/flyprint/blob/HEAD/HOW.md) gives an overview of the design: how a single flight is found among all the world’s flights at no cost, how images from two satellites are matched to look like one, and how a home city is worked out from flights alone.
