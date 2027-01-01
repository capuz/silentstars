---
repo: "uhyo/funstack-ui"
name: "funstack-ui"
description: "Experimental project. Headless UI library for React"
readmeQualityOk: true
url: "https://github.com/uhyo/funstack-ui"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
stars: 5
forks: 0
openIssues: 48
closedIssues: 299
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-15T11:19:10Z"
lastCommitAt: "2027-01-01T10:50:28Z"
lastReleaseAt: "2027-01-01T02:14:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 85
undervaluedScore: 61
maintainers: ["uhyo"]
openGraphImageUrl: "https://opengraph.githubassets.com/98ef996a63d5bbe79c4ea5b589d74b0ec9261d92dfe416d8f6dfe4844f839732/uhyo/funstack-ui"
---

# FUNSTACK UI

> **Beta.** The API is believed complete but not yet used in production. Breaking changes can still
> ship, each with a migration note in the release notes. See
> [Stability](https://ui.funstack.work/roadmap#stability).

Headless UI library for React — the first Async React-native UI library. Part of the FUNSTACK family.

Documentation: https://ui.funstack.work

See [docs/vision.md](https://github.com/uhyo/funstack-ui/blob/HEAD/docs/vision.md) for the principles behind the project.

## Installation

```sh
npm install @funstack/ui
```

React 19.3 or later is required (`react` and `react-dom` are peer dependencies).

## Using with AI agents

`@funstack/ui` ships an agent skill and its documentation as Markdown. After installing the
package, install the skill with `npx funstack-ui-skill-installer` (or `pnpm exec
funstack-ui-skill-installer`), so that it matches the installed version. The site also serves
[llms.txt](https://ui.funstack.work/llms.txt), [llms-full.txt](https://ui.funstack.work/llms-full.txt)
and a `.md` version of every page.
