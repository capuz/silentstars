---
repo: "medvertical/records-fhir-validator"
name: "records-fhir-validator"
description: "Free pure-TypeScript HL7 FHIR R4/R4B/R5/R6 validator — CLI, Node.js SDK, GitHub Action & online validator (Apache-2.0)"
readmeQualityOk: true
url: "https://github.com/medvertical/records-fhir-validator"
homepage: "https://medvertical.com/validator"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["fhir", "fhirpath", "healthcare", "hl7", "typescript", "validation", "data-quality", "ehds", "fhir-r4", "fhir-r5"]
stars: 16
forks: 4
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-05-05T10:22:00Z"
lastCommitAt: "2026-12-29T10:28:12Z"
lastReleaseAt: "2026-06-23T17:31:15Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 83
undervaluedScore: 52
maintainers: ["sheydin"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1229724455/91503b9b-ec07-4ded-afe9-a87b80d2ca89"
---

# Records FHIR Validator

Pure TypeScript FHIR validator for CI pipelines, GitHub Actions, and
standalone Node.js use. Its CLI accepts FHIR JSON, XML, and NDJSON and validates
the normalized resources against
StructureDefinitions, FHIRPath invariants, terminology bindings, references,
slicing, extensions, Bundle rules, metadata, and optional custom rules without
requiring a JVM, database, or Records server.

Use your own FHIR [terminology server](#terminology-servers) from the CLI,
GitHub Action, or Node.js SDK. The SDK also supports authentication and multiple servers.
