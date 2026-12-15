---
repo: "sister-software/mailwoman"
name: "mailwoman"
description: "Postal address intelligence for parsing, geocoding, and matching."
readmeQualityOk: true
url: "https://github.com/sister-software/mailwoman"
homepage: "https://mailwoman.post"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["address", "address-validation", "postal", "geocoder", "geocoding", "onnx", "spatial-analysis"]
stars: 8
forks: 1
openIssues: 131
closedIssues: 1275
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2024-10-26T22:26:18Z"
lastCommitAt: "2026-12-15T22:39:09Z"
lastReleaseAt: "2026-06-11T05:45:59Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 80
maintainers: ["GirlBossRush", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/879072703/4cf56044-0a03-42e9-821f-8258bf9ca87e"
---

Mailwoman turns free-text postal addresses into structured components (house number,
street, locality, region, postcode, country) and resolves them to coordinates against an
open gazetteer. It is a small transformer encoder (~30M params) that performs BIO token
classification over a 33-label schema. It **isn't** an LLM, and no part of it is
generative. It performs conventional entity recognition. That method suits short, structured strings.

It runs in Node.js and the browser, without Elasticsearch or a multi-gigabyte libpostal
install. The model is about 30 MB. It resolves coordinates from a SQLite gazetteer at the finest
tier available: admin, postcode, street, or rooftop (US and French national registers).

```sh
npx mailwoman parse "1600 Amphitheatre Parkway, Mountain View, CA 94043"
```

## Installation

```sh npm2yarn
npm install mailwoman
```

That installs the CLI, the neural runtime, and the US-English model weights. For French
addresses, add `@mailwoman/neural-weights-fr-fr`. For coordinate resolution, add
`@mailwoman/resolver-wof-sqlite`.

> **Important**
>
> Requires Node.js ≥ 24.18.0.
