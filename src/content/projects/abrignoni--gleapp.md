---
repo: "abrignoni/GLEAPP"
name: "GLEAPP"
description: "GLEAPP - Graphics, Logs, Examination, Automated Processing, Parsing: image and video forensic triage toolkit"
readmeQualityOk: true
url: "https://github.com/abrignoni/GLEAPP"
language: "Python"
languages: ["Python"]
languagePcts: [83]
stars: 29
forks: 7
openIssues: 2
closedIssues: 19
watchers: 1
contributors: 7
recentReleases: 7
createdAt: "2026-09-02T01:30:16Z"
lastCommitAt: "2026-12-29T13:39:40Z"
lastReleaseAt: "2026-11-27T00:29:13Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 49
maintainers: ["abrignoni", "charpy4n6", "Johann-PLW"]
openGraphImageUrl: "https://opengraph.githubassets.com/da1639047fceacbe3a8e3af30e90c551d76641840ca1a8ebec49e0a4cffcfb08/abrignoni/GLEAPP"
---

# GLEAPP: Graphics · Logs · Examination · Automated Processing · Parsing

An open-source toolkit for **triaging and analyzing large sets of images and
video** in a digital-forensics workflow.

GLEAPP ingests media from folders (or a JSON job file), hashes and de-duplicates
it, pulls metadata, extracts video key frames, runs lightweight visual
screening, matches against known-hash lists, and gives you a fast local **review
gallery** with right-click *find-similar* and *cursor-scrub video preview*.

> **Scope / intended use.** GLEAPP is a defensive investigative tool for
> authorized examiners. It does **not** ship, download, or connect to any
> illegal-content hash database and it performs **no** content classification:
> categorization is always a human decision. Every case is seeded with the
> locked category scheme of the examiner's region, chosen at first launch: the
> **Project VIC 2.0 (US)** scheme (codes 0–5) in the US, or one of 16 other
> countries' and agencies' schemes; the examiner adds their own categories
> above those as needed.
