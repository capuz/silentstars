---
repo: "studiometa/js-toolkit"
name: "js-toolkit"
description: "🔧 A data-attributes driven JavaScript tiny framework"
readmeQualityOk: true
url: "https://github.com/studiometa/js-toolkit"
homepage: "https://js-toolkit.studiometa.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["component", "components", "framework", "javascript", "javascript-framework", "javascript-library", "library", "toolkit"]
stars: 35
forks: 4
openIssues: 2
closedIssues: 94
watchers: 10
contributors: 10
recentReleases: 0
createdAt: "2020-02-18T07:55:29Z"
lastCommitAt: "2026-12-23T10:45:19Z"
lastReleaseAt: "2020-08-06T20:46:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 95
undervaluedScore: 59
maintainers: ["titouanmathis", "github-actions[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0416b3bcbb4fd9e18bece93d9b51abf8f499e8d63bc8b9c7f06f91fc78cf324b/studiometa/js-toolkit"
discussionCount: 0
---

# js-toolkit

> A JavaScript data-attributes driven micro-framework shipped with plenty of useful utility functions to boost your project.

This is the monorepo for `@studiometa/js-toolkit` and its companion packages.

## What is it?

The toolkit lets you write components as classes and bind them to the DOM with `data-…` attributes. A component declares the elements it needs, and the framework mounts it wherever it appears in the page.

```html
<div data-component="Counter" data-option-step="2">
  <button data-ref="add">Add</button>
  <button data-ref="remove">Remove</button>
  <input data-ref="count" type="number" value="0" />
</div>
```

```js
import { Base, registerComponent } from '@studiometa/js-toolkit';

class Counter extends Base {
  static config = {
    name: 'Counter',
    refs: ['add', 'remove', 'count'],
    options: { step: { type: Number, default: 1 } },
  };

  onAddClick() {
    this.$refs.count.value = this.$refs.count.valueAsNumber + this.$options.step;
  }
}

registerComponent(Counter);
```

Its main objectives are:
