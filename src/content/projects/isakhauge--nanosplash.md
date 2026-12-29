---
repo: "isakhauge/nanosplash"
name: "nanosplash"
description: "The tiny loading screen for web artisans"
readmeQualityOk: true
url: "https://github.com/isakhauge/nanosplash"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["javascript", "loader", "splash-screen", "loading", "loading-indicator", "loading-screen", "loading-spinner", "spinner", "spinners", "splash"]
stars: 15
forks: 1
openIssues: 0
closedIssues: 41
watchers: 1
contributors: 5
recentReleases: 6
createdAt: "2021-07-05T13:51:58Z"
lastCommitAt: "2026-12-29T17:08:41Z"
lastReleaseAt: "2026-12-27T16:00:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 92
undervaluedScore: 75
maintainers: ["isakhauge", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b1108c464fb1428917fd55c1c4ff555eaa36e7c3b9f5645625a6dc673908bd2/isakhauge/nanosplash"
---

&nbsp;&nbsp;·&nbsp;&nbsp;
  &nbsp;&nbsp;·&nbsp;&nbsp;

Nanosplash covers your page, or any element on it, while your code works. Then it gets out of the way.

## Why Nanosplash

Works with React, Vue, Svelte, Angular and plain JavaScript.

## Install

```bash
npm install nanosplash
```

Or drop it in from a CDN with no build step. This exposes a ready-made `window.ns` once the page has loaded:

```html
<script src="https://unpkg.com/nanosplash/dist/iife/ns.iife.js"></script>
```

Works in Chrome and Edge 125, Firefox 127, Safari 17.5, and later.

## Quick start

```js
import { useNs } from 'nanosplash'

const ns = useNs()

ns.show('Loading')
// ...do work...
ns.hide()
```

## Usage

### Fullscreen or scoped to an element

```js
ns.show() // fullscreen spinner, no text
ns.show('Loading') // fullscreen spinner with a label
ns.show('Fetching data', '#dashboard') // inside an element, by CSS selector
ns.show('Please wait', document.querySelector('.card')) // by element reference
```

Calling `show()` again on the same container updates the label instead of stacking a second spinner. The fullscreen splash never touches the page's scroll position.
