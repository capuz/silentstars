---
repo: "MHKhan50/carepath-clinic-coordination"
name: "carepath-clinic-coordination"
description: "Clinic appointment and referral coordination with agents, on synthetic patients; administrative only, no clinical advice"
readmeQualityOk: true
url: "https://github.com/MHKhan50/carepath-clinic-coordination"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["healthcare", "python"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-05T23:07:40Z"
lastCommitAt: "2026-12-28T14:40:28Z"
lastReleaseAt: "2026-12-25T03:57:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 20
maintainers: ["MHKhan50"]
openGraphImageUrl: "https://opengraph.githubassets.com/be12abedb682abebe42faad7dce470e53f9eb92271965f414aadfaef05ea8fc9/MHKhan50/carepath-clinic-coordination"
---

# CarePath: Care-Gap Lists and Differential Testing of FHIR Readers

**A clinic coordinator needs a list of patients who are due something: a diabetes blood test, a blood-pressure check,
a flu vaccine, a bowel-cancer screen. Does the list depend on how the software reads the records? And can a cheap
cross-check between two exports of the same records catch the reader bugs that would change it?**

Version `0.2.0` · Python 3.10+ · standard library (matplotlib for figures) · CPU, under 2 minutes

The tool reads patient records, applies nine care-gap rules and lists who is due. It has two independent readers, one
for CSV exports and one for HL7 FHIR R4 bundles. It checks that they agree on the same patients, and it measures what
seven plausible reader shortcuts do to the list.
