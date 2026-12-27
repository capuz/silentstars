---
repo: "manuc66/JsonSubTypes"
name: "JsonSubTypes"
description: "Discriminated Json Subtypes Converter implementation for .NET"
readmeQualityOk: true
url: "https://github.com/manuc66/JsonSubTypes"
homepage: "https://manuc66.github.io/JsonSubTypes/"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["json", "converter", "subtype", "inheritance", "deserializeobject", "csharp", "polymorphism", "dotnet"]
stars: 435
forks: 51
openIssues: 1
closedIssues: 86
watchers: 5
contributors: 14
recentReleases: 0
createdAt: "2017-06-15T22:13:20Z"
lastCommitAt: "2026-12-27T15:25:20Z"
lastReleaseAt: "2019-01-19T14:03:47Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 96
undervaluedScore: 38
maintainers: ["manuc66", "dependabot[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e46f6613b6da5fe78d6e0d3a757c7b5a8ce20330235ffe8b46b16ee8be81f0d4/manuc66/JsonSubTypes"
fundingLinks: ["GITHUB:https://github.com/manuc66", "CUSTOM:https://www.paypal.me/manuc66"]
---

# __JsonSubTypes__
__JsonSubTypes__ is a discriminated Json sub-type Converter implementation for .NET

## Which package? State and choices

`JsonSubTypes` exists in two packages that share the same API and registration model (attributes and `JsonSubtypesConverterBuilder`):

- **`JsonSubTypes`** — for `Newtonsoft.Json`, the original and stable package.
- **`JsonSubTypes.Text.Json`** (`.NET 8+`) — for `System.Text.Json`. **Experimental**: the API is complete and the code fully tested, but the stable `1.0.0` release is still pending.

The examples below use the Newtonsoft.Json package; the API is the same for `System.Text.Json`, so read them either way. If you are targeting `System.Text.Json`, then after these examples jump to the [System.Text.Json variant](#systemtextjson-variant) section, which explains the engines available there (`Build()` converter, `BuildResolver()`, AOT generator) and their differences and limitations.
