---
repo: "Elfsquad/configurator"
name: "configurator"
description: "The @elfsquad/configurator package is a wrapper around the Elfsquad configurator API"
readmeQualityOk: true
url: "https://github.com/Elfsquad/configurator"
homepage: "https://docs.elfsquad.io/docs/configurator/libraries/elfsquad-configurator-library"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["configurator", "cpq", "elfsquad"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2021-08-27T12:02:59Z"
lastCommitAt: "2026-12-25T10:56:07Z"
lastReleaseAt: "2022-10-27T08:30:17Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 91
undervaluedScore: 65
maintainers: ["ovaar", "mariusz-peplinski", "p-bartosz"]
openGraphImageUrl: "https://opengraph.githubassets.com/58740641b9858be314023234679db20acf3b19aa10856e6f420e47589e7957e4/Elfsquad/configurator"
---

# Elfsquad Configurator Library

The Elfsquad Configurator Library allows you to easily interact with the [Configurator API](https://docs.elfsquad.io/apis/configurator).

## Documentation
Documentation can be found on https://docs.elfsquad.io/docs/configurator/libraries/elfsquad-configurator-library

## Hidden nodes for the 3D viewer
A model can mark a hidden node as "still send to the 3D viewer". Such a node is not in `root` or
`steps`. It is in `viewerFeatures`, keyed by the feature's Reference, on the configuration and on
each linked configuration for that configuration's own nodes. A node without a Reference has no
entry. The map is absent when there is nothing to send, and there is nothing to opt in to.

```javascript
const material = configuration.viewerFeatures?.["Frame_Material"];
const selected = material?.features.find((feature) => feature.isSelected);
```
