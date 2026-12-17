---
repo: "oxibus/automotive_diag"
name: "automotive_diag"
description: "Unified Diagnostic Services/UDS (ISO-14229-1), KWP2000 (ISO-142330), OBD-II (ISO-9141), and DoIP (ISO-13400) definitions to communicate with the road vehicle ECUs in Rust."
readmeQualityOk: true
url: "https://github.com/oxibus/automotive_diag"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 106
forks: 18
openIssues: 0
closedIssues: 4
watchers: 7
contributors: 12
recentReleases: 0
createdAt: "2023-03-13T02:07:35Z"
lastCommitAt: "2026-12-17T05:31:54Z"
lastReleaseAt: "2025-05-24T06:58:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 81
undervaluedScore: 39
maintainers: ["nyurik", "dependabot[bot]", "pre-commit-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7c2888af00cb5d96d6bd3f50d2f9c2f42e612dfe8d95457e6a83ba424dfb85f7/oxibus/automotive_diag"
---

# Automotive diagnostics in Rust

Low-level `no_std` structs and enums for road-vehicle diagnostic protocols:

* [UDS](https://en.wikipedia.org/wiki/Unified_Diagnostic_Services) – Unified Diagnostic Services (ISO 14229-1, editions 2006, 2013 and 2020)
* [KWP2000](https://en.wikipedia.org/wiki/Keyword_Protocol_2000) – Keyword Protocol 2000 (ISO 14230)
* [OBD-II](https://en.wikipedia.org/wiki/On-board_diagnostics) – On-board diagnostics (ISO 9141)
* [DoIP](https://automotivevehicletesting.com/vehicle-diagnostics/doip/) – Diagnostics over IP (ISO 13400)

Optional features: `bin-proto`, `defmt`, `serde`, and `pyo3` (see `Cargo.toml`).
The `bin-proto` feature requires Rust 1.100 or newer; all other features support the crate's MSRV (`rust-version` in `Cargo.toml`).

Most common commands and responses are implemented and documented.
If something is missing, please open an issue or, better, a pull request.
The long-term goal is to provide all core message definitions and (de-)serialization for both `no_std` and `std`.

## Usage

### Converting to and from numbers

Every value is a Rust `enum` that converts to and from its numeric value:
