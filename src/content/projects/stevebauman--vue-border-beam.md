---
repo: "stevebauman/vue-border-beam"
name: "vue-border-beam"
description: "Animated border beam effect for Vue"
readmeQualityOk: true
url: "https://github.com/stevebauman/vue-border-beam"
homepage: "https://stevebauman.github.io/vue-border-beam/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-07-06T19:04:34Z"
lastCommitAt: "2026-11-30T14:14:55Z"
lastReleaseAt: "2026-11-30T14:15:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 24
maintainers: ["stevebauman"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ca40f783a2fe952a94c2c807a7e7690001b739bd8222ec84b7682341f607322/stevebauman/vue-border-beam"
---

---

Animated border beam effect for Vue. This is a Vue 3 port of [`border-beam`](https://github.com/Jakubantalik/border-beam), with the same visual presets and a Vue-friendly event API.

Add a traveling or breathing glow animation around any element: cards, buttons, inputs, search bars, chat boxes, or loading panels.

## Requirements

- Vue 3.3+
- Modern browser with CSS `@property` support for the smoothest rotate animations

## Install

```bash
npm install @stevebauman/vue-border-beam
```

## Quick start

```vue
<script setup lang="ts">
import { BorderBeam } from '@stevebauman/vue-border-beam';
</script>

<template>
  <BorderBeam>
    <div style="padding: 32px; border-radius: 16px; background: #1d1d1d;">
      Your content here
    </div>
  </BorderBeam>
</template>
```

`BorderBeam` wraps your content and overlays the animated effect. When `border-radius` is not provided, it auto-detects the radius of the first child element.

## Presets

Built-in presets control the glow style and motion. They fall into two families.

### Rotate

Use rotate presets for traveling beam effects.
