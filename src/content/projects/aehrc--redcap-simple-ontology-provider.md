---
repo: "aehrc/redcap_simple_ontology_provider"
name: "redcap_simple_ontology_provider"
description: "REDCap external module provides simple implementation of the ontology provider mechanism."
readmeQualityOk: true
url: "https://github.com/aehrc/redcap_simple_ontology_provider"
language: "PHP"
languages: ["PHP"]
languagePcts: [95]
topics: ["redcap", "redcap-external-module", "redcap-repo"]
stars: 7
forks: 2
openIssues: 1
closedIssues: 10
watchers: 9
contributors: 8
recentReleases: 0
createdAt: "2018-11-22T04:57:25Z"
lastCommitAt: "2026-12-16T01:07:13Z"
lastReleaseAt: "2021-05-03T22:47:14Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 92
undervaluedScore: 49
maintainers: ["dconlan", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/380ff0cebfdc3455145ea8f68f892a0c95803a1beeeec34fd95b6e29eecfcf3b/aehrc/redcap_simple_ontology_provider"
---

# Simple Ontology External Module

This module allows the definition of a custom set of 'ontologies' which can be used to provide autocomplete
functionality for a text field, without needing an external server: each ontology is a static list of code/display
pairs (and optional synonyms) entered directly into the module's settings. Ontologies can be defined at a site or
project level, and a default value can be specified to be returned if no match is found. Since version 0.4, an
option has been added to select to swap between word based searching and a full match with all entered text.

Version 0.5 introduces support for synonyms and marking entries as inactive.

For a terser, automatically generated commit-by-commit version record, see [CHANGELOG.md](https://github.com/aehrc/redcap_simple_ontology_provider/blob/HEAD/CHANGELOG.md).

## Requirements

- PHP 8.0.0 or later
- REDCap 15.0.9 or later (the first LTS with External Module framework version 16; on the standard track, 14.6.4)
