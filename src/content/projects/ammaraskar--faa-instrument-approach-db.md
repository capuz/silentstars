---
repo: "ammaraskar/faa-instrument-approach-db"
name: "faa-instrument-approach-db"
description: "Analyze and create friendly json dumps of FAA instrument approaches"
readmeQualityOk: true
url: "https://github.com/ammaraskar/faa-instrument-approach-db"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 15
forks: 4
openIssues: 5
closedIssues: 2
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2024-07-19T17:54:59Z"
lastCommitAt: "2026-12-27T15:28:32Z"
lastReleaseAt: "2026-12-08T21:51:15Z"
status: "thriving"
tags: []
healthScore: 86
undervaluedScore: 32
maintainers: ["ammaraskar"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3603211c83c072c7e0d87c6b018e2d6d94b4904c697322f4905f02a95c97914/ammaraskar/faa-instrument-approach-db"
---

# Instrument Approach Database

Database of instrument approaches generated from parsing FAA Approach plates.

## Why not use CIFP?

As neat as the free FAA [CIFP](https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/cifp/download/)
(Coded Instrument Flight Procedures) is, it lack some approaches in the 
`Not_In_CIFP.xlsx` (random internet comment said these are ones which the FAA
has not certified to meet the ARNIC424 standards).

It also lacks some vital information such as the approach minimums. As per an
aeuronautical inquiry, the FAA confirmed the CIFP does not have minimums and
said that they do not offer approach minimums for download in any electronic
format.

Also, as far as I can tell, the CIFP is not a master information source for
approaches either. The master is encoded textually as part of Form 8260-x, e.g
`Form FAA 8260-3 - ILS Standard Instrument Approach Procedure` and are not
available to the public.

CIFP and approach plates are likely derived from this. The Form 8260 is a truly
cursed thing, you can view one
[here](https://github.com/ammaraskar/faa-instrument-approach-db/blob/master/test_data/8260%20ILS%20RWY%2028L%20SFO.pdf).
