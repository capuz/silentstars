---
repo: "PureJsImage/PureJsImage"
name: "PureJsImage"
description: "Low-memory JavaScript image processing for Node.js, browsers and AWS Lambda. Resize photos and read scientific images with zero-dependency TypeScript codecs."
readmeQualityOk: true
url: "https://github.com/PureJsImage/PureJsImage"
homepage: "https://purejsimage.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["aws-lambda", "image-processing", "image-resize", "javascript", "jpeg", "png", "serverless", "typescript", "webp", "zero-dependency"]
stars: 47
forks: 11
openIssues: 1
closedIssues: 14
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2026-08-06T22:02:57Z"
lastCommitAt: "2026-12-22T20:12:03Z"
lastReleaseAt: "2026-08-19T00:29:48Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 98
undervaluedScore: 42
maintainers: ["a-r-d"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5b2ff45cada8bfe5a49e9e2ecb007133f2b06daa78cd34f5332a1d9efb5a5f1/PureJsImage/PureJsImage"
discussionCount: 2
---

Resize photos in Node.js, browsers and AWS Lambda without native binaries.<br>
The same library reads microscopy, astronomy and satellite data in the browser.</p>

```sh
npm install purejsimage
```

`convert` needs a version after 0.28.0. Those versions also bring `AGENTS.md`, a guide for coding agents.

```js
import { writeFile } from 'node:fs/promises'
import { convert } from 'purejsimage'

const photo = await convert('photo.jpg', { format: 'webp', width: 1024, maxBytes: 100_000 })
await writeFile('photo.webp', photo.bytes)
// The report gives the size, the quality and what the new file lost.
console.log(photo.report)
```

[More about `convert`](https://github.com/PureJsImage/PureJsImage/blob/HEAD/docs/convert.md) · [In the browser](https://github.com/PureJsImage/PureJsImage/blob/HEAD/docs/convert.md#in-a-browser) · [All guides](#guides-and-examples)

## Quickstart with agents

Paste this into your coding agent and add your task.
