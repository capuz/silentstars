---
repo: "HL7/bulk-data"
name: "bulk-data"
description: "Bulk Data Implementation Guide"
readmeQualityOk: true
url: "https://github.com/HL7/bulk-data"
language: "GLSL"
languages: ["GLSL"]
languagePcts: [64]
stars: 41
forks: 21
openIssues: 0
closedIssues: 0
watchers: 13
contributors: 13
recentReleases: 0
createdAt: "2019-02-11T15:44:25Z"
lastCommitAt: "2026-11-30T19:30:52Z"
lastReleaseAt: "2025-12-11T14:04:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 80
undervaluedScore: 47
maintainers: ["gotdan", "Healthedata1"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ab0b694d52d3d6ea931e7b821cbf8263b0f631ff437aa6d77328a95919f090a/HL7/bulk-data"
---

# FHIR Bulk Data Access Implementation Guide

The FHIR Bulk Data Access Implementation Guide defines a standardized, FHIR based approach for exporting bulk data from a FHIR server to a pre-authorized client.

### View

* Official Publication: https://hl7.org/fhir/uv/bulkdata/
* CI Build: https://build.fhir.org/ig/HL7/bulk-data/

### Build

To build this Implementation Guide, please see the [IG Publisher documentation](https://confluence.hl7.org/pages/viewpage.action?pageId=175618322)

Build scripts (`_genonce.sh`, `_updatePublisher.sh`, etc.) are not kept in this repository, because the IG Publisher flags scripts in an IG's root folder as a security risk. Download `publisher.jar` from the [IG Publisher releases](https://github.com/HL7/fhir-ig-publisher/releases/latest) into `input-cache/`, then run:

```
java -jar input-cache/publisher.jar -ig .
```

Or, with Docker:

```
docker run --rm -v "$(pwd)":/home/publisher/ig -w /home/publisher/ig hl7fhir/ig-publisher-base:latest java -jar input-cache/publisher.jar -ig .
```
