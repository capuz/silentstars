---
repo: "jjrboucher/Colourize-RSIDs"
name: "Colourize-RSIDs"
description: "Script to colour text in a MS Word document based on rsidR values"
readmeQualityOk: true
url: "https://github.com/jjrboucher/Colourize-RSIDs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 2
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2024-04-08T17:41:09Z"
lastCommitAt: "2026-12-12T21:26:07Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 47
maintainers: ["jjrboucher"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a4a47c431d18f4376a62c411f1d028a262f122603c502e92b735ea71d07c47a/jjrboucher/Colourize-RSIDs"
---

# MS Word - Colourize text based on rsidR values

**Version 1.7.2**

## VALIDATE YOUR FINDINGS

This application assists with identifying visible text associated with Microsoft Word `w:rsidR` revision-save identifiers. Always validate findings you intend to rely on by examining the underlying OOXML: `word/document.xml` for the body, and the header, footer, note and comment parts for text held there. RSID analysis is corroborative and should not be treated as conclusive authorship attribution.

## Overview

Open a `.docx` file and the application identifies active `rsidR` values, lists them in the left pane, and shows their occurrence counts in descending order. It then asks whether to generate the RSID report, which helps you decide which values to colour. Colours can be assigned by hand, automatically with **Auto-colour**, or both. The document preview updates immediately.

The ribbon has three buttons: **Open Document**, **Save As...**, and **Generate Report**, which becomes **Open Report** once a report has been generated for the open document.
