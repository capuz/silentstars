---
repo: "aehrc/redcap_fhir_ontology_provider"
name: "redcap_fhir_ontology_provider"
description: "REDCap external module provides support for referencing an external Fhir based ontology server to lookup values."
readmeQualityOk: true
url: "https://github.com/aehrc/redcap_fhir_ontology_provider"
language: "PHP"
languages: ["PHP"]
languagePcts: [93]
topics: ["redcap", "redcap-external-module", "redcap-repo"]
stars: 10
forks: 5
openIssues: 1
closedIssues: 4
watchers: 8
contributors: 9
recentReleases: 1
createdAt: "2018-11-22T04:44:50Z"
lastCommitAt: "2026-12-16T01:05:51Z"
lastReleaseAt: "2026-10-26T00:21:17Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 91
undervaluedScore: 58
maintainers: ["dconlan", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c011e0c673f43a57941392a6d4add5e5f9a73032415561976a6e1839ac069d74/aehrc/redcap_fhir_ontology_provider"
---

# FHIR Ontology External Module

This module lets a REDCap project use an external FHIR terminology server (for example an Ontoserver instance, or
any other server hosting SNOMED CT, LOINC, or another code system) as the source of values for a text field's
autocomplete, instead of free text or a hand-maintained fixed list. A project designer picks a FHIR ValueSet for a
field in the Online Designer - by searching for one, or entering its URL directly - and from then on, typing into
that field during data entry or a survey searches the configured server's `ValueSet/$expand` operation and offers
matching codes, the same way REDCap's built-in BioPortal integration does for its own ontologies.

The sections below give the full story behind each version's changes - why, not just what. For a terser,
automatically generated commit-by-commit record, see [CHANGELOG.md](https://github.com/aehrc/redcap_fhir_ontology_provider/blob/HEAD/CHANGELOG.md).

## Requirements

- PHP 8.0.0 or later
- REDCap 15.0.9 or later (the first LTS with External Module framework version 16; on the standard track, 14.6.4)
