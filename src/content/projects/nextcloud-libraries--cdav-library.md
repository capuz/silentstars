---
repo: "nextcloud-libraries/cdav-library"
name: "cdav-library"
description: ":date: 📇 CalDAV and CardDAV client library for JavaScript"
readmeQualityOk: true
url: "https://github.com/nextcloud-libraries/cdav-library"
homepage: "https://www.npmjs.com/package/@nextcloud/cdav-library"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["javascript", "caldav", "carddav", "nextcloud", "rfc6352", "library", "js", "rfc4791", "cdav-library"]
stars: 74
forks: 17
openIssues: 9
closedIssues: 39
watchers: 5
contributors: 26
recentReleases: 0
createdAt: "2018-01-13T13:46:31Z"
lastCommitAt: "2026-11-30T13:14:07Z"
lastReleaseAt: "2026-05-04T18:55:25Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 52
maintainers: ["SebastianKrupinski", "renovate[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c08e7240b6666f1f5c82cf8070b9fb6ceafb43e12f5262240ab3e25b6e6202e9/nextcloud-libraries/cdav-library"
---

# cdav-library

:date: 📇 CalDAV and CardDAV client library for JavaScript

## Build the library

``` bash
# install dependencies
npm install

# build for dev and watch changes
npm run watch

# build for dev
npm run dev

# build for production with minification
npm run build

```
## TypeScript definitions

`npm run build` generates `dist/index.d.ts` for ES modules and
`dist/index.d.cts` for CommonJS. Development and watch builds also generate
these files. They are included in the npm package and resolved automatically:

```typescript
import DavClient from '@nextcloud/cdav-library'

const client = new DavClient({ rootUrl: 'https://example.com/remote.php/dav/' })
await client.connect({ enableCalDAV: true, enableCardDAV: true })
```

Definitions are generated from the JavaScript and JSDoc using the existing Vite
build. Update the JSDoc when changing the API; do not edit generated files in
`dist`. Dynamically exposed model properties need a JSDoc-annotated `this.property`
reference before they are installed in the constructor. Some legacy APIs still
use broad types where their JSDoc does not provide more detail.
