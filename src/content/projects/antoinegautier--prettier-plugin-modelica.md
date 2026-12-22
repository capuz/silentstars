---
repo: "AntoineGautier/prettier-plugin-modelica"
name: "prettier-plugin-modelica"
description: "Prettier Modelica Plugin"
readmeQualityOk: true
url: "https://github.com/AntoineGautier/prettier-plugin-modelica"
language: "TypeScript"
languages: ["TypeScript", "Modelica"]
languagePcts: [55, 43]
stars: 6
forks: 2
openIssues: 6
closedIssues: 10
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-01-08T12:56:46Z"
lastCommitAt: "2026-12-22T12:56:55Z"
lastReleaseAt: "2026-11-16T08:35:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 57
maintainers: ["AntoineGautier", "github-actions[bot]", "SVAGEN26"]
openGraphImageUrl: "https://opengraph.githubassets.com/99fadf4a0443b85e32bedf870a24e32d90d036922170b708f5d514b2df590480/AntoineGautier/prettier-plugin-modelica"
---

# prettier-plugin-modelica

A [Prettier](https://prettier.io/) plugin for formatting Modelica code.

Uses the [tree-sitter-modelica](https://github.com/OpenModelica/tree-sitter-modelica) grammar for parsing, which generates an abstract syntax tree (AST) that Prettier then formats back into consistently styled source code.

HTML documentation is formatted using Prettier's built-in HTML formatter.
As in the Modelica Language Specification (section 18.5.1), a string is HTML only if it is the value of `info` or `revisions` in the `Documentation` annotation and starts with `<html>` or `<HTML>`; every other string is left as is.
A documentation string whose HTML cannot be parsed is left as is, with a warning, and the rest of the file is formatted.
Certain tags are excluded from formatting to preserve their original integration into the document:
see `DEFAULT_PRESERVED_TAGS` in [src/print/html-embed-formatter.ts](https://github.com/AntoineGautier/prettier-plugin-modelica/blob/HEAD/src/print/html-embed-formatter.ts).

## Installation

From [npm](https://www.npmjs.com/package/prettier-plugin-modelica):

```bash
npm install --save-dev prettier-plugin-modelica prettier
```
