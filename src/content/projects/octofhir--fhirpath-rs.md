---
repo: "octofhir/fhirpath-rs"
name: "fhirpath-rs"
description: "FHIRPath tools written in Rust"
readmeQualityOk: true
url: "https://github.com/octofhir/fhirpath-rs"
homepage: "https://octofhir.github.io/fhirpath-rs/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 25
forks: 5
openIssues: 0
closedIssues: 12
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-07-19T18:57:07Z"
lastCommitAt: "2026-12-12T21:30:56Z"
lastReleaseAt: "2025-08-04T15:30:55Z"
status: "thriving"
tags: ["funded"]
healthScore: 98
undervaluedScore: 67
maintainers: ["octoshikari", "actions-user", "mberg"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1022757186/28c1e99c-6dcb-43ed-af70-fc9f0a25ea08"
fundingLinks: ["CUSTOM:https://boosty.to/octoshikari"]
discussionCount: 1
---

## Supported Versions

| | Version |
| - | - |
| **FHIRPath** | [3.0.0 (STU3, Release 3)](https://hl7.org/fhirpath/STU3/), normative and STU parts, plus the additions in the [3.1 continuous build](https://build.fhir.org/ig/HL7/FHIRPath/) (snapshot of 2026-10-25 in [`spec/`](https://github.com/octofhir/fhirpath-rs/blob/HEAD/spec/)); checked against the official fhir-test-cases R5 and R6 FHIRPath suites |
| **FHIR models** | R4, R4B and R5 via [octofhir-fhirschema](https://crates.io/crates/octofhir-fhirschema) |
| **FHIR extensions** | FHIR-specific functions (`resolve()`, `extension()`, `memberOf()`, `conformsTo()`, ...), `%terminologies`, `%factory` and `%server` per the FHIR API Incubator |
| **Document extensions** | HL7 Java `section()`, `entry()`, `entryIn()`, `resources()`, `resourcesIn()`, `sameSubject()`, `hasCoding()`; [contract](https://github.com/octofhir/fhirpath-rs/blob/HEAD/docs/src/content/docs/document-functions.mdx) (not standard FHIRPath) |
| **SQL on FHIR** | `getResourceKey()` / `getReferenceKey()` behind the `sql-on-fhir` feature |
| **Rust** | 1.98 or newer (MSRV, `rust-version` in `Cargo.toml`), edition 2024 |
