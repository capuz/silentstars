---
repo: "terser/html-minifier-terser"
name: "html-minifier-terser"
description: "actively maintained fork of html-minifier - minify HTML, CSS and JS code using terser - supports ES6 code"
readmeQualityOk: true
url: "https://github.com/terser/html-minifier-terser"
homepage: "https://terser.org/html-minifier-terser"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["minify", "uglify", "compress", "uglify-js", "uglifyjs", "terser", "cli", "es6", "ecmascript6"]
stars: 483
forks: 48
openIssues: 17
closedIssues: 102
watchers: 7
contributors: 96
recentReleases: 0
createdAt: "2019-11-02T07:49:27Z"
lastCommitAt: "2026-12-26T10:29:45Z"
lastReleaseAt: "2021-09-01T18:11:17Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 82
undervaluedScore: 35
maintainers: ["dependabot[bot]", "sibiraj-s", "tonycoder-hub"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab2d80b9ea1a6298bc13251e83e76ffe761933aba34b324d6ba68889df20884f/terser/html-minifier-terser"
discussionCount: 3
---

# HTMLMinifier

[HTMLMinifier](https://terser.org/html-minifier-terser/) is a highly **configurable**, **well-tested**, JavaScript-based HTML minifier.

## Installation

From NPM for use as a command line app:

```shell
npm install html-minifier-terser -g
```

From NPM for programmatic use:

```shell
npm install html-minifier-terser
```

## Usage

**Note** that almost all options are disabled by default. Experiment and find what works best for you and your project.

For command line usage please see `html-minifier-terser --help` for a list of available options.

**Sample command line:**

```bash
html-minifier-terser --collapse-whitespace --remove-comments --minify-js true
```

### Node.js

```js
const { minify } = require('html-minifier-terser');

const result = await minify('<p title="blah" id="moo">foo</p>', {
  removeAttributeQuotes: true,
});
result; // '<p title=blah id=moo>foo</p>'
```

TypeScript declarations are included, so `@types/html-minifier-terser` is not needed. The options type is exported as `MinifyOptions`.
