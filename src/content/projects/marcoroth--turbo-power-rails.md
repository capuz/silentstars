---
repo: "marcoroth/turbo_power-rails"
name: "turbo_power-rails"
description: "Power-pack for Turbo Streams"
readmeQualityOk: true
url: "https://github.com/marcoroth/turbo_power-rails"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [99]
topics: ["turbo", "hotwire", "turbostreams", "rails", "ruby", "hacktoberfest"]
stars: 353
forks: 12
openIssues: 9
closedIssues: 11
watchers: 5
contributors: 9
recentReleases: 0
createdAt: "2022-08-26T13:29:31Z"
lastCommitAt: "2026-12-29T05:38:28Z"
lastReleaseAt: "2023-09-15T16:26:34Z"
status: "thriving"
tags: ["funded"]
healthScore: 66
undervaluedScore: 22
maintainers: ["marcoroth", "dependabot[bot]", "adrianthedev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/529268980/118ddd08-05a4-46c2-810e-7a7495d31c9c"
fundingLinks: ["GITHUB:https://github.com/marcoroth"]
---

## Getting Started

TurboPower Rails is a power-pack for Turbo Streams. This gem provides server-side Ruby helpers for the NPM package [`turbo_power`](https://github.com/marcoroth/turbo_power).

## Important Note

This is very much a work in progress right now. This requires Turbo 8, which comes with the gem `turbo-rails >= 2.0.0` or the NPM package `@hotwired/turbo-rails >= 8.0.0`.

**Also:** I can't guarantee that the current API stays that way, there might be even more ways to improve it.

## Installation

Install the gem and add to the application's Gemfile by executing:

```shell
bundle add turbo_power
```

### With import maps

The gem ships the JavaScript and pins `turbo_power` for you, so there is nothing to add to `config/importmap.rb`. Initialize TurboPower in `app/javascript/application.js`:

```diff
  // app/javascript/application.js
- import "@hotwired/turbo-rails"
+ import { Turbo } from "@hotwired/turbo-rails"
+ import TurboPower from "turbo_power"
+
+ TurboPower.initialize(Turbo.StreamActions)
```
