---
repo: "floor/material"
name: "material"
description: "Material Design 3 expressive components for the web: as plain JavaScript, as web components, and as React, Vue, Svelte and Solid components. Written in TypeScript, with zero dependencies."
readmeQualityOk: true
url: "https://github.com/floor/material"
homepage: "https://md3.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["design-system", "material-design", "material-design-", "md3", "react", "solid", "svelte", "typescript", "ui-components", "vue"]
stars: 46
forks: 12
openIssues: 153
closedIssues: 369
watchers: 2
contributors: 17
recentReleases: 10
createdAt: "2015-02-21T01:17:24Z"
lastCommitAt: "2026-12-20T08:33:49Z"
lastReleaseAt: "2026-10-16T17:09:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 94
undervaluedScore: 62
maintainers: ["floor"]
openGraphImageUrl: "https://opengraph.githubassets.com/a200ff88b60eb803f83e1bf75d58666699c9bf43539f23633dbda841bc78cc92/floor/material"
discussionCount: 10
---

# material

Material Design 3 for the web. Custom elements, React, Vue, Svelte, Solid and plain JavaScript. TypeScript, zero runtime dependencies.

**[Docs and live playgrounds](https://md3.io)** · **[Conformance](https://md3.io/specs/)** · **[Charter](https://github.com/floor/material/blob/main/CHARTER.md)** · **[Review process](https://github.com/floor/material/blob/main/REVIEW.md)**

## Install

```bash
npm install material
```

Previews of the next release are built from the `next` branch at [next.md3.io](https://next.md3.io).

```html
<script type="module">
  import 'material/styles/base';
  import 'material/elements/css';
  import { defineAll } from 'material/elements';
  defineAll();
</script>
<form>
  <m-text-field name="email" type="email" label="Email" required></m-text-field>
  <m-switch name="news" checked>Newsletter</m-switch>
  <m-button type="submit">Sign up</m-button>
</form>
```
