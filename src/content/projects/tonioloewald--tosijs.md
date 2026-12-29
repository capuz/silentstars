---
repo: "tonioloewald/tosijs"
name: "tosijs"
description: "ultra-lightweight web-components, streamlined DOM creation, and state management for modern web and node applications"
readmeQualityOk: true
url: "https://github.com/tonioloewald/tosijs"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 9
forks: 0
openIssues: 15
closedIssues: 38
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2022-10-20T14:53:49Z"
lastCommitAt: "2026-12-29T13:52:36Z"
lastReleaseAt: "2026-04-16T16:01:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 94
undervaluedScore: 68
maintainers: ["tonioloewald"]
openGraphImageUrl: "https://opengraph.githubassets.com/4117c8a9c126754cd082783f9a68c7f31fa0eff6d65306e7d87697779e8f7bba/tonioloewald/tosijs"
discussionCount: 0
---

# tosijs

[tosijs.net](https://tosijs.net) | [tosijs-ui](https://ui.tosijs.net) | [github](https://github.com/tonioloewald/tosijs) | [npm](https://www.npmjs.com/package/tosijs) | [cdn](https://www.jsdelivr.com/package/npm/tosijs) | [react-tosijs](https://react.tosijs.net) | [discord](https://discord.gg/ramJ9rgky5)

`tosijs` keeps the state of a web app in plain objects and wires it to real DOM elements.
Change the state and the elements bound to it update, with no virtual DOM, no JSX and no
build step. It is small enough to read in an afternoon.

```
npm install tosijs      # or: bun add tosijs
```

```
import { tosi, elements } from 'tosijs'

const { app } = tosi({ app: { name: 'world' } })
const { h1, input } = elements

document.body.append(
  h1('Hello, ', app.name),
  input({ bindValue: app.name })
)
```

No build step at all? The same code runs from a CDN in a module script:

```
<script type="module">
  import { tosi, elements } from 'https://cdn.jsdelivr.net/npm/tosijs/dist/module.js'
  // …
</script>
```
