---
repo: "Esri/arcgis-rest-js"
name: "arcgis-rest-js"
description: "compact, modular JavaScript wrappers for the ArcGIS REST API"
readmeQualityOk: true
url: "https://github.com/Esri/arcgis-rest-js"
homepage: "https://developers.arcgis.com/arcgis-rest-js/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["data-management", "javascript", "rest-api", "esri", "web-development", "vanilla", "arcgis", "hacktoberfest"]
stars: 394
forks: 127
openIssues: 49
closedIssues: 429
watchers: 288
contributors: 82
recentReleases: 0
createdAt: "2017-07-10T15:40:20Z"
lastCommitAt: "2026-12-14T19:46:08Z"
lastReleaseAt: "2018-06-06T16:53:30Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero"]
healthScore: 85
undervaluedScore: 29
maintainers: ["dixonyant", "github-actions[bot]", "riajha-usc"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dc20fef731b090b17a10e5391b785d559b3c26da9ab60d123a71440677d3207/Esri/arcgis-rest-js"
discussionCount: 3
---

[npm-img]: https://img.shields.io/npm/v/@esri/arcgis-rest-request.svg?style=flat-square
[npm-url]: https://www.npmjs.com/package/@esri/arcgis-rest-request
[gzip-image]: https://img.badgesize.io/https://unpkg.com/@esri/arcgis-rest-request/dist/bundled/request.umd.min.js?compression=gzip
[license-img]: https://img.shields.io/badge/license-Apache%202.0-orange.svg?style=flat-square
[license-url]: #license

# @esri/arcgis-rest-js

> compact, modular JavaScript wrappers for the ArcGIS REST API that run in Node.js and modern browsers.

## Table of Contents

- [@esri/arcgis-rest-js](#esriarcgis-rest-js)
  - [Table of Contents](#table-of-contents)
    - [Example](#example)
    - [Get Started](#get-started)
    - [Documentation](#documentation)
    - [Instructions](#instructions)
    - [Packages](#packages)
    - [Issues](#issues)
    - [Versioning](#versioning)
    - [Contributing](#contributing)
    - [License](#license)

### Example

```js
import { request } from "@esri/arcgis-rest-request";

const url =
  "https://www.arcgis.com/sharing/rest/content/items/6e03e8c26aad4b9c92a87c1063ddb0e3/data";

request(url).then((response) => {
  console.log(response); // WebMap JSON
});
```
