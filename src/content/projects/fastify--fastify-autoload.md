---
repo: "fastify/fastify-autoload"
name: "fastify-autoload"
description: "Require all plugins in a directory"
readmeQualityOk: true
url: "https://github.com/fastify/fastify-autoload"
homepage: "https://npmjs.com/package/@fastify/autoload"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [91]
topics: ["fastify", "fastify-plugin"]
stars: 371
forks: 80
openIssues: 5
closedIssues: 104
watchers: 13
contributors: 71
recentReleases: 0
createdAt: "2018-03-11T10:42:13Z"
lastCommitAt: "2026-12-14T09:42:37Z"
lastReleaseAt: "2019-12-06T22:29:46Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 87
undervaluedScore: 29
maintainers: ["dependabot[bot]", "mcollina", "Fdawgs"]
openGraphImageUrl: "https://opengraph.githubassets.com/bfb64e56fd433dd87bc8abb3f6af9207631f293248e5b66b533a372832f5143d/fastify/fastify-autoload"
fundingLinks: ["GITHUB:https://github.com/fastify", "OPEN_COLLECTIVE:https://opencollective.com/fastify"]
---

# @fastify/autoload

Convenience plugin for Fastify that loads all plugins found in a directory and automatically configures routes matching the folder structure.

## Installation

```
npm i @fastify/autoload
```

### Compatibility
| Plugin version | Fastify version |
| ---------------|-----------------|
| `>=7.x`        | `^6.x`          |
| `^6.x`         | `^5.x`          |
| `^5.x`         | `^4.x`          |
| `>=2.x <5.x`   | `^3.x`          |
| `^1.x`         | `^2.x`          |
| `^1.x`         | `^1.x`          |

Please note that if a Fastify version is out of support, then so are the corresponding versions of this plugin
in the table above.
See [Fastify's LTS policy](https://github.com/fastify/fastify/blob/main/docs/Reference/LTS.md) for more details.

## Example

Fastify server that automatically loads in all plugins from the `plugins` directory:

```js
const fastify = require('fastify')
const autoload = require('@fastify/autoload')

const app = fastify()

app.register(autoload, {
  dir: path.join(__dirname, 'plugins')
})

app.listen({ port: 3000 })
```

or with ESM syntax:
