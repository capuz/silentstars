---
repo: "upflyjs/upfly"
name: "upfly"
description: "Optimize your repo's images without breaking a reference"
readmeQualityOk: true
url: "https://github.com/upflyjs/upfly"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["avif", "cli", "image", "image-optimization", "static-site", "webp"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 5
createdAt: "2025-08-09T19:42:41Z"
lastCommitAt: "2026-12-23T10:36:11Z"
lastReleaseAt: "2026-10-29T12:56:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 76
maintainers: ["ramin-010"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1035164440/88bf0211-4274-43ca-a687-c391bf1934dc"
---

> **Looking for the Express upload middleware?** That is Upfly 2: `npm i upfly@2`. Its code is on the
> [`v2` branch](https://github.com/upflyjs/upfly/tree/v2) and its documentation at
> [upflyjs.github.io/upfly](https://upflyjs.github.io/upfly/). Upfly 3, below, is a different product: a
> command-line tool that optimizes the images in a codebase.

Upfly converts your images to WebP and updates the code that points at them, as one change you can review and
undo. Anything it cannot prove, it leaves alone and tells you why.

Converting an image takes one command. The real work is every place the old file is named: an `import` in a
component, a `src` or `srcset` in a page, a `url()` in a stylesheet, a path in a Markdown post or a JSON file. Miss
one and the image breaks on your site.

Upfly does that work. It finds the images in your repository and the lines that use them, converts each image that
comes out smaller, and rewrites those lines. With `--commit`, the whole change is one commit you can review, and
`npx upfly undo` puts it back. Where it cannot prove what a path points at, it leaves the path alone, and its full
plan lists each such path with the reason.
