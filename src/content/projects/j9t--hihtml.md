---
repo: "j9t/hihtml"
name: "hihtml"
description: "The HTML supertool to validate, link-check, and minify web pages"
readmeQualityOk: true
url: "https://github.com/j9t/hihtml"
homepage: "https://www.npmjs.com/package/hihtml"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["conformance", "html", "html-minifier", "html-validate", "link-check", "links", "minification", "minifier", "minify", "quality"]
stars: 33
forks: 2
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-05-13T08:10:29Z"
lastCommitAt: "2026-12-18T09:51:33Z"
status: "thriving"
tags: ["funded"]
healthScore: 98
undervaluedScore: 47
maintainers: ["j9t", "depfu[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1237477778/e9a2cda1-2ae9-4314-ac25-5ac9e5002121"
fundingLinks: ["GITHUB:https://github.com/j9t"]
---

# hihtml, the HTML Processing Supertool

hihtml—“high-quality HTML”—bundles several key HTML tools into one, making HTML validation and semantics control, link checking, and minification as easy as it gets: [HTML-validate](https://html-validate.org/) for validation, [ObsoHTML](https://github.com/j9t/obsohtml) for deprecated markup detection, Node’s built-in `http`/`https` for link checking, and [HTML Minifier (HM)](https://github.com/j9t/html-minifier) for minification. hihtml provides a CLI and a programmatic API, and comes with strong defaults but is still highly configurable.

## Usage

### 1. CLI

#### Installation

Consider using hihtml via npx:

```shell
npx hihtml
```

#### Execution

Without options, hihtml validates HTML files and checks for deprecated markup in the current directory. A directory (or file) can be passed as an argument—`npx hihtml src`—to check somewhere else. Use flags to control behavior:
