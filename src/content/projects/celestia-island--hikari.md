---
repo: "celestia-island/hikari"
name: "hikari"
description: "A Rust UI framework built on WASI."
readmeQualityOk: true
url: "https://github.com/celestia-island/hikari"
homepage: "https://hikari.docs.celestia.world"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [51, 33]
topics: ["engine", "rust", "frontend", "website"]
stars: 26
forks: 3
openIssues: 9
closedIssues: 10
watchers: 6
contributors: 4
recentReleases: 2
createdAt: "2023-01-12T14:26:16Z"
lastCommitAt: "2026-12-07T11:34:30Z"
lastReleaseAt: "2026-11-28T09:39:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 61
maintainers: ["langyo"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e969fee43c53ad0e0105e864570b1c6d6446d200967655f70c69da6b4a888e0/celestia-island/hikari"
---

The Frontend of Everything

  
      alt="CI Status" />
  
  
  
  
  

      Website
      Quick Start
      Documentation
      Architecture

> One design system, two runtimes — production-grade UI components for Vue 3 and Rust/WASM

**Hikari** (光, "light") is a next-generation UI library built around a single design system that ships to two first-class runtimes: the `hikari-*` crates for Rust/WASM (on the [tairitsu](https://github.com/celestia-island/tairitsu) framework — `tairitsu-vdom`, `tairitsu-hooks`, `tairitsu-macros`, `tairitsu-style` ^0.5.18) and `@celestia-island/hikari` for Vue 3. Both runtimes share the same SCSS design core, theming model, and motion vocabulary, so a product keeps one visual language whether it renders in a Vue application or a Rust/WASM target. The same core is designed to grow further — toward powering standalone applications beyond the browser.

## Vision

Hikari is built for the next generation of application interfaces:
