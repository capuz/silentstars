---
repo: "ObjectVision/GeoDMS"
name: "GeoDMS"
description: "Source code for the GeoDMS software"
readmeQualityOk: true
url: "https://github.com/ObjectVision/GeoDMS"
homepage: "https://www.geodms.nl/"
language: "C++"
languages: ["C++"]
languagePcts: [91]
topics: ["analitycs", "data-science", "gis"]
stars: 15
forks: 1
openIssues: 21
closedIssues: 1291
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2022-09-19T11:24:03Z"
lastCommitAt: "2026-12-01T11:07:16Z"
lastReleaseAt: "2022-12-07T10:08:25Z"
status: "thriving"
tags: ["solo_builder", "community_hub"]
healthScore: 99
undervaluedScore: 71
maintainers: ["MaartenHilferink"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/538467274/344e994a-a6e6-4fde-af13-ff0b0a284889"
discussionCount: 63
---

# GeoDMS

GeoDMS (Geographic Data & Model Software) is an open-source platform for spatial models that calculate with large grid, vector and attribute data: discrete allocation of land use under capacity restrictions, accessibility with impedance matrices and network assignment, and scenarios compared side by side. A model is a set of plain-text configuration files that declare every map, table and indicator as an expression over source data. A multi-threaded C++ engine calculates what is requested, checks units and domains, and shows how any result was derived, so a model is scripted, reproducible and auditable, at the scale of the Netherlands at 10 m or Europe at 100 m on a single workstation.

## When to use GeoDMS, and when another tool fits better

GeoDMS is a modelling platform, not a general-purpose GIS. It is less suitable for quickly making a simple thematic map (use QGIS or ArcGIS for that) and for managing or versioning data (use a database or a version control system).
