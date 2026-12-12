---
repo: "Felix140/tritone"
name: "tritone"
description: "Text in, animated isometric diagrams out: stories that explain a system step by step, and Mermaid drawn in 3D."
readmeQualityOk: true
url: "https://github.com/Felix140/tritone"
homepage: "https://tritonejs.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["animation", "architecture", "diagram", "explainer", "isometric", "markdown", "mermaid", "svg"]
stars: 8
forks: 2
openIssues: 22
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-12-05T01:03:09Z"
lastCommitAt: "2026-12-12T21:27:00Z"
lastReleaseAt: "2026-12-12T13:33:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 81
undervaluedScore: 45
maintainers: ["Felix140", "aaas72", "daichunghy"]
openGraphImageUrl: "https://opengraph.githubassets.com/235f7afd6d1e56da6993e94ed8025dfe9dc9eaf83448feb7cd62939efe830e4c/Felix140/tritone"
discussionCount: 0
---

# Tritone

Text in, animated isometric diagrams out.

Tritone turns a few lines of text into a diagram that explains a system step by step: actors on an isometric
floor, messages travelling between them, a narration beside it. It is to animated explainers what
[Mermaid](https://mermaid.js.org) is to static diagrams, and it reads Mermaid text too.

The picture above is one self-playing SVG file, with no script. It was written like this:

```tritone
story What happens when you place an order

you(laptop)[You]
api(server)[Orders API]
db(database)[Orders DB]

step Save the order
  you -> api: POST /orders
  api -> db: INSERT order
  db --> api: ok
  say The API checks the cart and writes the order.
  set Database = 18 ms
```

> **Status: early.** Until 1.0, the API and the language may still change.
> What works today is listed below; what does not is in
> [the limits](https://github.com/Felix140/tritone/blob/main/ARCHITECTURE.md#known-limits).
