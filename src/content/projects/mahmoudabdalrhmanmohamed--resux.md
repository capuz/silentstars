---
repo: "MahmoudAbdalrhmanMohamed/resux"
name: "resux"
description: "HTML-first resumable web framework with .vue single-file components and file-based routing: the server renders HTML and serializes state, the browser loads handlers only on interaction."
readmeQualityOk: true
url: "https://github.com/MahmoudAbdalrhmanMohamed/resux"
homepage: "https://resux-docs.vercel.app/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["framework", "fullstack", "hydration", "islands", "jamstack", "javascript", "metaframework", "nitro", "nodejs", "partial-hydration"]
stars: 6
forks: 0
openIssues: 4
closedIssues: 5
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-04-30T23:02:32Z"
lastCommitAt: "2027-01-02T10:39:10Z"
lastReleaseAt: "2027-01-01T00:09:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 67
maintainers: ["MahmoudAbdalrhmanMohamed", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5636ce0815f6267eca08d1058ee0ae20a80557d358bf4ce31cdf019cbb040eb5/MahmoudAbdalrhmanMohamed/resux"
---

**HTML-first web framework with a resumable runtime.** The server renders the page and saves the state it needs to continue; the browser downloads no JavaScript until an interaction asks for it.

[Live demo](https://resux-zero-js.vercel.app) · [Measure it in your browser](https://resux-js-proof.vercel.app/measure) · [Documentation](https://resux-docs.vercel.app) · [Changelog](https://github.com/MahmoudAbdalrhmanMohamed/resux/blob/main/CHANGELOG.md) · [npm](https://www.npmjs.com/package/resuxjs)

## The proof

A page with one click handler on resux-js-proof.vercel.app, built with resuxjs 1.20.3 and loaded cold in Chrome 159 at 390x844 on 1 January 2027: **13.9 kB of HTML, 5.6 kB of it on the wire, and zero JavaScript requests**. The click asks for three files, 53.8 kB in total, and the counter answers in the same moment. A page with no client work at all is served with no script element.
