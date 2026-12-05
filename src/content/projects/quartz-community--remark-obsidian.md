---
repo: "quartz-community/remark-obsidian"
name: "remark-obsidian"
description: "Quartz's remark plugin for Obsidian."
readmeQualityOk: true
url: "https://github.com/quartz-community/remark-obsidian"
homepage: "https://www.npmjs.com/package/@quartz-community/remark-obsidian"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["markdown-parser", "obsidian", "obsidian-md", "remark", "unified", "remark-plugin"]
stars: 6
forks: 1
openIssues: 2
closedIssues: 17
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-02-15T20:07:27Z"
lastCommitAt: "2026-12-05T18:41:28Z"
lastReleaseAt: "2026-11-21T14:29:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 80
maintainers: ["saberzero1"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ed190f665218fd19c663194fb5f9ac812d1c2a645190ee36e02322ab164d788/quartz-community/remark-obsidian"
---

# remark-obsidian

A [remark](https://github.com/remarkjs/remark) plugin that parses Markdown the way
[Obsidian](https://obsidian.md) does: wikilinks and embeds, callouts, `==highlights==`,
`#tags`, `%%comments%%`, math, footnotes and inline footnotes, frontmatter and custom task
boxes — with Obsidian's tokens and positions, measured against the app itself. It is the
Markdown parser behind [Quartz](https://quartz.jzhao.xyz)'s Obsidian support.

## Install

```bash
npm install @quartz-community/remark-obsidian
```

## Usage

```js
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkObsidian from "@quartz-community/remark-obsidian";

const markdown = "A [[note|link]], ==a highlight== and a #tag.\n";
const processor = unified().use(remarkParse).use(remarkGfm).use(remarkObsidian);
const tree = processor.runSync(processor.parse(markdown), markdown);
```
