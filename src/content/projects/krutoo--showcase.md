---
repo: "krutoo/showcase"
name: "showcase"
description: "Simple alternative of Storybook. Idiomatic, build tool agnostic"
readmeQualityOk: true
url: "https://github.com/krutoo/showcase"
homepage: "https://krutoo.github.io/showcase"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["alternative", "react", "sanbox", "storybook", "types", "javascript", "typescript"]
stars: 6
forks: 1
openIssues: 2
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-06-20T12:22:02Z"
lastCommitAt: "2026-12-17T11:28:34Z"
lastReleaseAt: "2026-04-03T14:47:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 50
maintainers: ["krutoo"]
openGraphImageUrl: "https://opengraph.githubassets.com/322aaa84b77ed1f29febf7900328ea78fceb2a5dcc740ae6e578f9747501655d/krutoo/showcase"
---

# Showcase

Simple library for creating websites with examples of how your web oriented code works.

It is build tool agnostic alternative of Storybook.

Currently only React is supported.

MDX also supported as a story module (if your bundler is configured).

### Key features

- any bundler supported
- ability to show extra source files for story
- ability to fully customize showcase page and sandbox page

## Installation

```bash
npm add @krutoo/showcase
```

## Usage

First of all you need to create your "story modules" - modules with example of usage of your library.

For example you can store all _story modules_ in `./stories/` folder of your project.

A typical _story module_ looks like this:
