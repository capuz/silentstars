---
repo: "mogest/prawn-svg"
name: "prawn-svg"
description: "SVG renderer for Prawn Ruby PDF library"
readmeQualityOk: true
url: "https://github.com/mogest/prawn-svg"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 201
forks: 65
openIssues: 0
closedIssues: 146
watchers: 7
contributors: 20
recentReleases: 0
createdAt: "2010-03-25T08:46:31Z"
lastCommitAt: "2026-12-04T20:31:25Z"
lastReleaseAt: "2018-07-25T22:18:37Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 43
maintainers: ["mogest"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3fac20b46caf6c4196b51467c557960e3e2dd2e925f1bd76cd89f9691322e43/mogest/prawn-svg"
---

# prawn-svg

An SVG renderer for the [Prawn PDF library](https://github.com/prawnpdf/prawn).

This will take an SVG document as input and render it into your PDF, along with whatever else you build with Prawn.

prawn-svg requires Prawn 2.3.0 or later, and Ruby 2.7 or later.

## Using prawn-svg

```ruby
Prawn::Document.generate("test.pdf") do
  svg '<svg><rect width="100" height="100" fill="red"></rect></svg>'
end
```

prawn-svg will do something sensible if you call it with only an SVG document, but you can also
pass the following options to tailor its operation.  Unknown options raise `ArgumentError`.

- **`:at`**\
  Type: `[x, y]` · Default: none\
  Location on the page to draw the SVG.

- **`:position`**\
  Type: `:left`, `:center`, `:right`, integer · Default: `:left`\
  Horizontal position, if `:at` isn't given.

- **`:vposition`**\
  Type: `:top`, `:center`, `:bottom`, integer · Default: current cursor position\
  Vertical position, if `:at` isn't given.

- **`:width`**\
  Type: integer · Default: horizontal space available\
  Desired width of the SVG.

- **`:height`**\
  Type: integer · Default: vertical space available\
  Desired height of the SVG.
