---
repo: "lehigh-university-libraries/scribe"
name: "scribe"
description: "A web-based IIIF annotation editor with visual overlay editing and intelligent OCR processing optimized for handwritten text."
readmeQualityOk: true
url: "https://github.com/lehigh-university-libraries/scribe"
homepage: "https://lehigh-university-libraries.github.io/scribe/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [59, 22]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-08-20T16:50:24Z"
lastCommitAt: "2026-12-05T12:24:58Z"
lastReleaseAt: "2026-03-11T10:09:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 65
maintainers: ["joecorall", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/68840d0ffca232a3415b5b3761fd1dea5db328b7f3cb0ad5602cbc96cae356df/lehigh-university-libraries/scribe"
---

# Scribe

Scribe processes handwritten documents with reusable segmentation and
transcription contexts, then lets users correct the result in a text-first
Mirador editor. Correction state is stored as IIIF Presentation 3
AnnotationPages using the IIIF Text Granularity Extension.

Scribe accepts a single image URL, a single upload, a multi-file ingest, or a
IIIF manifest. Its Connect API is also intended for external IIIF editors and
plugins.

Workspace API keys created without explicit scopes use their selected role's
permissions. Explicit scopes further restrict that role. Previously created
keys with empty scopes remain denied and must be recreated.

> Scribe is greenfield software under active hardening. Treat `main` as a
> development branch until every published
> [release criterion](https://github.com/lehigh-university-libraries/scribe/blob/HEAD/docs/reference/release-criteria.md) is backed by a passing
> automated check.
