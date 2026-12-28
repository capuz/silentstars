---
repo: "dev-five-git/devup-ui"
name: "devup-ui"
description: "JSX Zero-Runtime UI Styling Library"
readmeQualityOk: true
url: "https://github.com/dev-five-git/devup-ui"
homepage: "https://devup-ui.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [53, 33]
topics: ["css", "css-in-js", "react", "rust", "zero-runtime", "hacktoberfest"]
stars: 365
forks: 37
openIssues: 0
closedIssues: 147
watchers: 3
contributors: 21
recentReleases: 0
createdAt: "2024-12-31T05:15:33Z"
lastCommitAt: "2026-12-28T12:15:39Z"
lastReleaseAt: "2025-01-16T05:59:24Z"
status: "thriving"
tags: ["funded"]
healthScore: 100
undervaluedScore: 40
maintainers: ["github-actions[bot]", "owjs3901", "basil-k-aji-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ba9e2a2ee776e20c21571e7657c27ab70976aae619e11190f0082dfb9ef1942/dev-five-git/devup-ui"
fundingLinks: ["GITHUB:https://github.com/dev-five-git", "PATREON:https://patreon.com/JeongMinOh", "OPEN_COLLECTIVE:https://opencollective.com/devup-ui"]
discussionCount: 1
---

The Future of CSS-in-JS — Zero Runtime, Full Power

---

---

English | [한국어](https://github.com/dev-five-git/devup-ui/blob/HEAD/README_ko.md)

## Why Devup UI?

**Devup UI isn't just another CSS-in-JS library — it's the next evolution.**

Traditional CSS-in-JS solutions force you to choose between developer experience and performance. Devup UI eliminates this trade-off entirely by processing all styles at build time using a Rust-powered preprocessor.

- **Broad Syntax Coverage**: Variables, conditionals, responsive arrays, pseudo-selectors, `styled()`, Emotion's `css` prop and more compile at build time; anything the build cannot know is a [located build error](https://devup-ui.com/docs/build-errors), never a silent miss ([supported syntax & limitations](https://devup-ui.com/docs/limitations))
- **Familiar API**: `styled()` API compatible with styled-components and Emotion patterns
- **True Zero Runtime**: No JavaScript execution for styling at runtime. Period.
- **Smallest Bundle Size**: Optimized class names (`a`, `b`, ... `aa`, `ab`) minimize CSS output
- **Fastest Build Times**: Rust + WebAssembly delivers unmatched preprocessing speed
