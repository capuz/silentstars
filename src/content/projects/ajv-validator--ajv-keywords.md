---
repo: "ajv-validator/ajv-keywords"
name: "ajv-keywords"
description: "Additional JSON-Schema keywords for Ajv JSON validator"
readmeQualityOk: true
url: "https://github.com/ajv-validator/ajv-keywords"
homepage: "https://ajv.js.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["json-schema", "ajv", "validator", "keywords"]
stars: 260
forks: 52
openIssues: 27
closedIssues: 81
watchers: 7
contributors: 21
recentReleases: 0
createdAt: "2016-06-05T19:30:05Z"
lastCommitAt: "2026-12-26T10:29:51Z"
lastReleaseAt: "2017-05-29T20:05:01Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 89
undervaluedScore: 24
maintainers: ["evgeny-simplex"]
openGraphImageUrl: "https://opengraph.githubassets.com/f857edc0feb0949d0c5df240cbf4b6e2ec3d7221707d374fa897233af8631bd4/ajv-validator/ajv-keywords"
fundingLinks: ["GITHUB:https://github.com/epoberezkin"]
---

# ajv-keywords

Custom JSON-Schema keywords for [Ajv](https://github.com/epoberezkin/ajv) validator

**Please note**: This readme file is for [ajv-keywords v5.0.0](https://github.com/ajv-validator/ajv-keywords/releases/tag/v5.0.0) that should be used with [ajv v8](https://github.com/ajv-validator/ajv).

[ajv-keywords v3](https://github.com/ajv-validator/ajv-keywords/tree/v3) should be used with [ajv v6](https://github.com/ajv-validator/ajv/tree/v6).

## Contents

- [Install](#install)
- [Usage](#usage)
- [Keywords](#keywords)
  - [Types](#types)
    - [typeof](#typeof)
    - [instanceof](#instanceof)<sup>\+</sup>
  - [Keywords for numbers](#keywords-for-numbers)
    - [range and exclusiveRange](#range-and-exclusiverange)
  - [Keywords for strings](#keywords-for-strings)
    - [regexp](#regexp)
    - [transform](#transform)<sup>\*</sup>
  - [Keywords for arrays](#keywords-for-arrays)
    - [uniqueItemProperties](#uniqueitemproperties)<sup>\+</sup>
  - [Keywords for objects](#keywords-for-objects)
    - [allRequired](#allrequired)
    - [anyRequired](#anyrequired)
    - [oneRequired](#onerequired)
    - [patternRequired](#patternrequired)
    - [prohibited](#prohibited)
    -…
