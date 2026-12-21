---
repo: "emargareten/inertia-modal"
name: "inertia-modal"
description: "Implement backend-driven modal dialogs for Laravel+Inertia apps."
readmeQualityOk: true
url: "https://github.com/emargareten/inertia-modal"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [72, 28]
topics: ["inertiajs", "laravel", "modals"]
stars: 88
forks: 11
openIssues: 0
closedIssues: 23
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2023-01-22T12:39:02Z"
lastCommitAt: "2026-12-21T11:02:06Z"
lastReleaseAt: "2024-03-07T14:50:52Z"
status: "thriving"
tags: []
healthScore: 86
undervaluedScore: 35
maintainers: ["emargareten", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/878e2557782f62a9a83ccb953f47443969c1269a18b6786418130185e1e4bb7d/emargareten/inertia-modal"
---

# Inertia Modal

Inertia Modal is a Laravel package that lets you implement backend-driven modal dialogs for Inertia apps. A modal feels like a part of the page it opens over, while it has its own route and URL: you can link to it, share it and open it directly.

> **Note**
>
> This package supports Laravel 11+, PHP 8.2+, Inertia v3 and Vue 3 only.

Upgrading from v3? Version 4 changes how modals open and close, so please read the [breaking changes](https://github.com/emargareten/inertia-modal/blob/HEAD/CHANGELOG.md) first.

## Installation

Install the package with Composer, which includes the frontend code:

```bash
composer require emargareten/inertia-modal
```

Install the frontend peer dependencies in your application if they are not already present:

```bash
npm install @inertiajs/vue3 vue
```

Optionally, add an alias for the frontend code. The examples below use it. Without the alias, import from `vendor/emargareten/inertia-modal` instead.
