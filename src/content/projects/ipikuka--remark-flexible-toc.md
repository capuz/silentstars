---
repo: "ipikuka/remark-flexible-toc"
name: "remark-flexible-toc"
description: "Remark plugin to expose the table of contents via Vfile.data or via an option reference"
readmeQualityOk: true
url: "https://github.com/ipikuka/remark-flexible-toc"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 16
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2024-02-19T09:48:36Z"
lastCommitAt: "2026-12-16T09:08:22Z"
lastReleaseAt: "2026-08-18T20:34:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 62
maintainers: ["talatkuyuk", "OpenDeernet"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4f28b5e738614ba6a24eeffa1251acb776cf52895f8421bb9c13126357b8fe5/ipikuka/remark-flexible-toc"
fundingLinks: ["GITHUB:https://github.com/ipikuka"]
---

# remark-flexible-toc

**A robust Next.js newsletter `Next.js Weekly` is sponsoring me** 💖

A warm thanks 🙌 to [@ErfanEbrahimnia](https://github.com/ErfanEbrahimnia), [@avitorio](https://github.com/avitorio), [@recepkyk](https://github.com/recepkyk), and [@LSeaburg](https://github.com/LSeaburg) for the [support](https://github.com/sponsors/ipikuka) 💖

---

This package is a [**unified**][unified] ([**remark**][remark]) plugin **to expose the table of contents via `Vfile.data` or via an option reference in markdown.**

**`remark-flexible-toc`** also exports `generateTocItemsFromMdast` to generate the table of contents items directly from an MDAST tree without requiring a unified processor or a VFile.

[**unified**][unified] is a project that transforms content with abstract syntax trees (ASTs) using the new parser [**micromark**][micromark]. [**remark**][remark] adds support for markdown to unified. [**mdast**][mdast] is the Markdown Abstract Syntax Tree (AST) which is a specification for representing markdown in a syntax tree.

**This plugin is a remark plugin that doesn't transform the MDAST but gets info from the MDAST.**
