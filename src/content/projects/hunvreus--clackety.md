---
repo: "hunvreus/clackety"
name: "clackety"
description: "Mechanical keyboard sounds for the web. Zero runtime dependencies."
readmeQualityOk: true
url: "https://github.com/hunvreus/clackety"
homepage: "https://clackety.dev"
language: "JavaScript"
languages: ["JavaScript", "Swift"]
languagePcts: [50, 29]
topics: ["clack", "click", "keyboard", "mechanical-keyboard"]
stars: 54
forks: 3
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-14T04:33:26Z"
lastCommitAt: "2026-12-28T13:32:42Z"
lastReleaseAt: "2026-12-17T04:37:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 58
undervaluedScore: 26
maintainers: ["hunvreus"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e35c84c1299f6cfba929fdaf9919873f022177754173b46c6523954fb0a2e74/hunvreus/clackety"
fundingLinks: ["GITHUB:https://github.com/hunvreus"]
---

# 

Mechanical keyboard sounds for the web. Add press and release sounds to an editor,
a typing game, or a whole page. Works with JavaScript and TypeScript, with no runtime
dependencies.

[Try the keyboard](https://clackety.dev/) · [Clackety for Mac](https://clackety.dev/#mac) · [Add to Chrome](https://chromewebstore.google.com/detail/clackety/higdnmjaknpgbkddkpfcigmnphhgoajc)

The demo follows your system theme until you select light or dark in the header. Your browser remembers the choice.

## Quick start

```sh
npm install clackety
```

```html
<button id="sound">Enable sound</button>
<textarea></textarea>
```

```ts
import { clackety } from 'clackety'

const keyboard = clackety({
  target: document.querySelector('textarea')!,
  switch: 'novelkeys-cream',
  volume: 0.5,
})

document.querySelector('#sound')!.addEventListener('click', async () => {
  await keyboard.enable()
})
```

Call enable from a click or tap so the browser can start audio. Call
`await keyboard.destroy()` when unmounting. Importing the module and creating
a keyboard are safe during server rendering. Audio and event methods require a browser.
