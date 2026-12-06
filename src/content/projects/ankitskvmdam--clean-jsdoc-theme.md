---
repo: "ankitskvmdam/clean-jsdoc-theme"
name: "clean-jsdoc-theme"
description: "A clean, responsive, and customizable theme for JSDoc. https://ankdev.me/clean-jsdoc-theme/"
readmeQualityOk: true
url: "https://github.com/ankitskvmdam/clean-jsdoc-theme"
homepage: "https://www.npmjs.com/package/clean-jsdoc-theme"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["jsdoc-theme", "jsdoc-template", "jsdoc"]
stars: 178
forks: 45
openIssues: 23
closedIssues: 156
watchers: 0
contributors: 18
recentReleases: 0
createdAt: "2019-11-10T07:41:52Z"
lastCommitAt: "2026-12-06T12:22:22Z"
lastReleaseAt: "2021-08-26T18:24:24Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 96
undervaluedScore: 45
maintainers: ["ankitskvmdam"]
openGraphImageUrl: "https://opengraph.githubassets.com/1db1fd431734be65cf9e2616cf29f13f0fd5dc7cb4908d872de936a4513a21b6/ankitskvmdam/clean-jsdoc-theme"
fundingLinks: ["GITHUB:https://github.com/ankitskvmdam"]
discussionCount: 15
---

# clean-jsdoc-theme

A fast, modern, LLM-friendly documentation theme for **JSDoc _and_ TypeDoc**. Point it at your source comments — and, optionally, a folder of Markdown guides — and v5 produces a static site: SSR-rendered chrome, lazy-hydrated Preact islands (sidebar, TOC, fuzzy command palette, theme toggle, settings, mobile nav, language switcher, copy-page button, code-block copy, tabbed code blocks, a Monaco source viewer), a co-located `.md` per page for LLMs, a built-in fuzzy search index, and optional multi-language (i18n) builds — all framework-free, with no CSS or build config required to get started.

> If clean-jsdoc-theme saves you time, please consider [sponsoring its development](https://github.com/sponsors/ankitskvmdam) — it directly funds the v5 rewrite and ongoing maintenance.

---

## Architecture

Four boundary packages (utils → setu/rang → dwar), each independently testable, glued together by thin JSDoc and TypeDoc bridges, plus the i18n pair (aadesh + bhasha):
