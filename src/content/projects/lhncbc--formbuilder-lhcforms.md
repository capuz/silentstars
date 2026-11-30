---
repo: "LHNCBC/formbuilder-lhcforms"
name: "formbuilder-lhcforms"
description: "Build LHC-Forms and FHIR Questionnaires"
readmeQualityOk: true
url: "https://github.com/LHNCBC/formbuilder-lhcforms"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["lhc-forms", "fhir-questionnaire"]
stars: 37
forks: 36
openIssues: 16
closedIssues: 29
watchers: 3
contributors: 11
recentReleases: 0
createdAt: "2018-09-26T20:13:50Z"
lastCommitAt: "2026-11-30T14:53:28Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 87
undervaluedScore: 63
maintainers: ["akanduru", "wamorn"]
openGraphImageUrl: "https://opengraph.githubassets.com/11bed8047b2606ca9f0d7a15736275bb2b1f500edf9562a29872264ae3378d3d/LHNCBC/formbuilder-lhcforms"
---

## What is NLM Form Builder?
[NLM Form Builder](https://formbuilder.nlm.nih.gov) is an open source web application to create and edit a
[FHIR Questionnaire](https://hl7.org/fhir/questionnaire.html) resource. The application
creates input forms supporting medical terminologies such as
[LOINC](https://loinc.org) and [SNOMED](https://www.snomed.org). This tool is
written in the Angular framework and is developed by the [Lister Hill National Center
for Biomedical Communications (LHNCBC)](https://lhbcbc.nlm.nih.gov), [National
Library of Medicine (NLM)](https://www.nlm.nih.gov), part of the [National
Institutes of Health (NIH)](https://www.nih.gov). It includes a preview of the
generated form using [LHC-Forms](https://lhncbc.github.io/lforms/)
widget.

## Minimum and maximum value restrictions

Form Builder currently supports editing and validating Minimum/Maximum value
restrictions only for integer and decimal questions. The FHIR
[`minValue` extension](https://hl7.org/fhir/extensions/StructureDefinition-minValue.html)
also permits date, dateTime, time, and Quantity values; these additional types are
not currently supported by Form Builder's Minimum/Maximum value editor or validation.
