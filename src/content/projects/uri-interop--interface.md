---
repo: "uri-interop/interface"
name: "interface"
description: "Interoperable URI interfaces for PHP 8.4+."
readmeQualityOk: true
url: "https://github.com/uri-interop/interface"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-02-08T15:02:23Z"
lastCommitAt: "2026-12-03T02:48:50Z"
lastReleaseAt: "2026-05-02T16:49:26Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 41
maintainers: ["pmjones"]
openGraphImageUrl: "https://opengraph.githubassets.com/e58fdcff76482c58039d509ce68f4f2a482a82312a6baaed1a0208f4e6311709/uri-interop/interface"
---

# Uri-Interop Standard Interface Package

Uri-Interop provides an interoperable package of standard interfaces for
working with URIs in PHP 8.4 or later. It reflects, refines, and reconciles
the common practices identified within
[several pre-existing projects][README-RESEARCH.md].

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD",
"SHOULD NOT", "RECOMMENDED",  "MAY", and "OPTIONAL" in this document are to be
interpreted as described in [BCP 14][] ([RFC 2119][], [RFC 8174][]).

This package attempts to adhere to the [Package Development Standards](https://php-pds.com/) approach to [naming and versioning](https://php-pds.com/#naming-and-versioning).

## Interfaces

This package defines the following interfaces:

- [_UriStruct_][] affords reading of URI component values and recomposing them into a string.

- [_MutableUriStruct_][] extends [_UriStruct_][] to afford direct modification of component values via property set hooks.

- [_ImmutableUriStruct_][] extends [_UriStruct_][] to afford immutable modification of component values via "with" methods.

- [_UriStructFactory_][] affords creating a new [_UriStruct_][] instance from parsed component values.
