---
repo: "microlinkhq/microlink"
name: "microlink"
description: "The web, ready for AI A single API for turning any URL into data. Built for apps & agents. Powered by real browsers."
readmeQualityOk: true
url: "https://github.com/microlinkhq/microlink"
homepage: "https://microlink.io"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
topics: ["api", "metadata", "microlink", "mql", "screenshot", "cli", "extract", "function", "lighthouse", "markdown"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-30T15:14:19Z"
lastCommitAt: "2026-12-13T18:27:09Z"
lastReleaseAt: "2026-08-05T18:12:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 51
maintainers: ["Kikobeats", "cursor[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8cb578b6010c6cbedeb28ba5a7399aede88ca6f29b532c91dde93adaa7d1047f/microlinkhq/microlink"
---

# microlink.io

> The [Microlink API](https://microlink.io) organized into products, each returning a direct result.

Turning a page into markdown, taking a screenshot, or getting every link on a page shouldn't require hand-writing query parameters. This package organizes the Microlink API into products — from Node or the CLI:

```mjs
import createClient from 'microlink.io'

const microlink = createClient()

const markdown = await microlink.markdown('https://example.com')
console.log(markdown) // → the page content as a Markdown string
```

```bash
npx microlink.io markdown https://example.com
```

## Install

```bash
npm install microlink.io
```

That also installs the `microlink` binary. Run it without installing anything via `npx microlink.io`, or install globally with `npm install -g microlink.io`. See [CLI](#cli) for every product as a subcommand.

## Usage

The export is a single factory. Call it once to get a client; the optional argument carries `apiKey` and any other client-wide defaults:
