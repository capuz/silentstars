---
repo: "AceTheCreator/apiuikit"
name: "apiuikit"
description: "React component library for rendering API specifications. Point it at an AsyncAPI document and get a full interactive UI, which includes: servers, channels, operations, messages, schemas, with no manual mapping required."
readmeQualityOk: true
url: "https://github.com/AceTheCreator/apiuikit"
homepage: "https://apiuikit.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 12
forks: 5
openIssues: 5
closedIssues: 17
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2024-12-14T04:52:44Z"
lastCommitAt: "2026-12-20T09:36:13Z"
lastReleaseAt: "2026-08-06T11:49:47Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 92
undervaluedScore: 75
maintainers: ["catosaurusrex2003", "AceTheCreator", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a16c04ea85005cacc442588a53c04a9ce5adf759874a06dbeb3b1b590f8acb1b/AceTheCreator/apiuikit"
---

# apiuikit

React component library for rendering API specifications. Point it at an AsyncAPI or OpenAPI document and get a full interactive UI, which includes: servers, channels/endpoints, operations, messages, schemas, with no manual mapping required.

**[▶ Try it out in the Playground](https://playground.apiuikit.com)**

> **Spec compatibility:** apiuikit renders AsyncAPI 3.x and OpenAPI 3.0/3.1
> documents. Version compatibility does not imply that every specification
> keyword has a dedicated UI; see [OpenAPI coverage](https://github.com/AceTheCreator/apiuikit/blob/HEAD/docs/usage/openapi.md#coverage)
> for the exact rendered features and deliberate limits.

## Install

```bash
npm install apiuikit
```

If you want to hand it a raw YAML/JSON string instead of a pre-parsed object, also install the peer dependency for whichever spec you're rendering:

```bash
npm install @asyncapi/parser      # for AsyncAPI documents
npm install @scalar/openapi-parser # for OpenAPI documents
```

## Usage in React

The quickest path to use the kit for AsyncAPI is to pass a pre-resolved AsyncAPI document object (e.g. imported from a JSON file, or fetched from your own backend):
