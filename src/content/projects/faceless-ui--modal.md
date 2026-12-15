---
repo: "faceless-ui/modal"
name: "modal"
description: "America's next top modal"
readmeQualityOk: true
url: "https://github.com/faceless-ui/modal"
homepage: "https://facelessui.com/docs/modal"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["react", "react-component", "modal", "dialog", "accessibility", "drawer", "popup", "mega-menu", "lightbox", "typescript"]
stars: 31
forks: 4
openIssues: 4
closedIssues: 25
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2019-10-02T16:47:01Z"
lastCommitAt: "2026-12-15T15:09:04Z"
lastReleaseAt: "2020-04-23T12:08:30Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 69
undervaluedScore: 36
maintainers: ["jacobsfletch", "nathanlentz", "r1tsuu"]
openGraphImageUrl: "https://opengraph.githubassets.com/d59e2677923ad5b5824540d311b391d327f40e3443bc04c26d0b645d1b5aaa10/faceless-ui/modal"
fundingLinks: ["GITHUB:https://github.com/jacobsfletch"]
discussionCount: 4
---

# React Modal

Read the full documentation [here](https://facelessui.com/docs/modal).

## Installation

```bash
$ npm i @faceless-ui/modal
$ # or
$ yarn add @faceless-ui/modal
$ # or
$ pnpm add @faceless-ui/modal
```

## Development

To develop this module locally, spin up the [demo app](https://github.com/faceless-ui/modal/blob/HEAD/demo/App.demo.js):

```bash
$ git clone git@github.com:faceless-ui/modal.git
$ yarn
$ yarn dev
$ open http://localhost:3000
```

## Testing

Browser tests use Playwright and run against the existing demo app in Chromium:

```bash
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm test
```

Run `pnpm test:typecheck` and `pnpm lint:tests` to check the test code.
To inspect a failure, run `pnpm exec playwright show-report`.

## License

[MIT](https://github.com/faceless-ui/modal/blob/master/LICENSE) Copyright (c) Faceless UI
