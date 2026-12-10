---
repo: "gt-csse/mellea-lrc"
name: "mellea-lrc"
description: "Mellea Legal Requirements Checker"
readmeQualityOk: true
url: "https://github.com/gt-csse/mellea-lrc"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 9
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-05-28T14:31:22Z"
lastCommitAt: "2026-12-10T18:46:11Z"
lastReleaseAt: "2026-07-21T15:21:23Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 47
maintainers: ["Woodygoodenough", "arpieb", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/436746056f2d6fbca2ecb9c9baf05b6ae93794241caf3de9b5cf1531cb77ab88/gt-csse/mellea-lrc"
---

**Project:**

**Development:**

## Contents
- [Overview](#overview)
- [Evaluations](#evaluations)
- [Installation](#installation)
- [Development](#development)
- [Additional Information](#additional-information)
- [License](#license)

## Overview

`mellea-lrc` checks whether the citations in a legal filing are valid and checks specificially 
for AI-hallucinated citations. It reads a document, finds every citation in it, 
and uses a [CourtListener backend](https://www.courtlistener.com/) to check for citation existence
and to match how the filing cites it — case name, court, year, and the proposition a pinpoint citation
is offered for. 

Three layers run in order, each consuming what the last produced:

| Layer | Input | Output |
| --- | --- | --- |
| Preprocessing | PDF or DOCX via [Docling](https://github.com/docling-project/docling), or plain text | `PreprocessedDocument` |
| Extraction | preprocessed text | `ExtractedDocument` |
| Validation | extracted citations | `ValidatedDocument` |
