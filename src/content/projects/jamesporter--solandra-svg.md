---
repo: "jamesporter/solandra-svg"
name: "solandra-svg"
description: "Creating SVG graphics, but with a nice API"
readmeQualityOk: true
url: "https://github.com/jamesporter/solandra-svg"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-04-21T17:22:58Z"
lastCommitAt: "2026-12-20T09:35:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 69
undervaluedScore: 36
maintainers: ["jamesporter", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5629f7c1a6607de5a31fa81112a139e56445570c23a27626e49f282ff7514b41/jamesporter/solandra-svg"
---

# Solandra SVG

Draw generative art in JavaScript or TypeScript. Solandra builds SVG paths, text and gradients with **zero runtime dependencies**. Use the same drawing code in a browser or in Node.js.

[Try the live sketch](https://solandra-svg.netlify.app/) · [API reference](https://solandra-svg.netlify.app/api) · [npm](https://www.npmjs.com/package/solandra-svg)

## Make your first SVG

In a project folder with Node.js installed, run

```sh
npm install solandra-svg
```

Save this as `ribbon.mjs` and run `node ribbon.mjs`. Open the resulting `ribbon.svg` in your browser.

```js
import { writeFileSync } from "node:fs"
import { SolandraSvg } from "solandra-svg"

const s = new SolandraSvg(800, 500, 42)
s.times(40, (i) => {
  const t = i / 40
  const y = 0.1 + 0.425 * t
  const bend = 0.85 - t + s.random() * 0.08
  s.strokedPath(a => a.stroke(195 + 150 * t, 80, 48))
    .moveTo([0.06, y])
    .cubicTo([0.38, bend], [0.62, 0.625 - bend], [0.94, y])
})

writeFileSync("ribbon.svg", s.image)
```
