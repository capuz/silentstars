---
repo: "archesproject/arches-lingo"
name: "arches-lingo"
description: "Arches Application for Authority Data Management"
readmeQualityOk: true
url: "https://github.com/archesproject/arches-lingo"
language: "Python"
languages: ["Python", "Vue"]
languagePcts: [52, 33]
stars: 6
forks: 0
openIssues: 44
closedIssues: 309
watchers: 11
contributors: 12
recentReleases: 0
createdAt: "2023-10-10T21:44:47Z"
lastCommitAt: "2026-12-22T20:23:02Z"
lastReleaseAt: "2026-07-31T20:57:43Z"
status: "thriving"
tags: ["hidden_gem", "community_watch"]
healthScore: 96
undervaluedScore: 65
maintainers: ["johnatawnclementawn", "robgaston", "aarongundel"]
openGraphImageUrl: "https://opengraph.githubassets.com/c977b765175fc62394a0196342ed0e0e17e559213ab07802e99c5cae0da7ad96/archesproject/arches-lingo"
---

# Welcome to Arches Lingo!

Arches Lingo is an Arches application for creating and managing thesauri and controlled vocabularies. It supports polyhierarchical thesauri, a publication lifecycle for schemes and concepts, SKOS import and export via RDF/XML, Turtle, and N-Triples, concept matching and merging, and reconciliation with OpenRefine. Arches Lingo is built on the Arches platform, an open-source software for managing cultural heritage data.

Please see the [project site](http://archesproject.org/) for more information on the Arches project. More information about Arches Lingo such as the roadmap and demos can also be found on the [Arches Lingo page](https://www.archesproject.org/lingo/).

## Requirements

Arches Lingo 1.2 requires Arches 8.2, and with it:

-   Python 3.12 or later
-   PostgreSQL 16 or later, with PostGIS
-   Elasticsearch 9
-   A Celery worker, for match detection, large imports and exports, and reference indexing (see [Celery workers](#celery-workers))
