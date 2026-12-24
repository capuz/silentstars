---
repo: "neo-stk/website"
name: "website"
description: "The neode.sk website and the NeoDesk documentation"
readmeQualityOk: true
url: "https://github.com/neo-stk/website"
homepage: "https://neode.sk"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [76]
stars: 6
forks: 0
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-11-22T20:40:33Z"
lastCommitAt: "2026-12-24T10:49:38Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 57
maintainers: ["rathlinus"]
openGraphImageUrl: "https://opengraph.githubassets.com/601c49238b10d3791a9598acd0f704fe4c6a2302af481e1c31e6def34758e2e5/neo-stk/website"
---

# NeoDesk website and docs

The website for neode.sk: the landing page on neode.sk and the documentation
on docs.neode.sk. `npm run build` turns this folder into static files in
`dist/`, which any web server can host.

The build is TypeScript that Node runs directly, without a compile step. It
needs Node 22.18 or newer, which strips the types itself.

```sh
npm install            # once
npm run build          # writes dist/, the same as node build.ts
npm run serve          # builds, then serves dist/ on http://localhost:4173
npm run typecheck      # checks the types with tsc; it writes nothing
```

`node build.mjs` still works and runs `build.ts`.

The build stops with a list of problems when a check fails. See
[Checks](#checks) for what it looks at.
