---
repo: "pewresearch/prc-wp-admin-dataview"
name: "prc-wp-admin-dataview"
description: "Shared WP DataViews admin list shells for core and shared post types. A modern way to manage content in WordPress."
readmeQualityOk: true
url: "https://github.com/pewresearch/prc-wp-admin-dataview"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [52, 43]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-13T23:21:57Z"
lastCommitAt: "2026-12-16T02:06:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 36
maintainers: ["prcdevgitbot", "sethrubenstein"]
openGraphImageUrl: "https://opengraph.githubassets.com/295a79123175bc2e25637c1e6c04b88d7893a611b43583ad9723a30f863687d2/pewresearch/prc-wp-admin-dataview"
---

# PRC WP Admin Dataview

Shared DataViews admin list shells for core and shared post types, plus a field-provider contract for domain plugins.

## What it does

- Replaces the classic `edit.php` list for `post` and `page` with a DataViews screen by default.
- Lets editors switch among table, grid, and list layouts. The last layout persists per browser and post type (localStorage).
- Mounts that screen through Gutenberg's `@wordpress/boot` `initSinglePage` runtime when the Boot script module is available (wp-admin chrome stays; Boot owns the stage layout, router `?p=`, and snackbars). Do not npm-install or webpack-bundle `@wordpress/boot`; consume Gutenberg's registered script module only. If Boot is missing, the classic bundle still `createRoot`s `#prc-wp-admin-dataview`.
- Keeps `?classic=1` so bulk actions, screen options, Empty Trash, and Quick Edit stay reachable. On DataViews list screens, open the WordPress command palette (Ctrl/Cmd+K) and run **Switch to classic {type} table** (for example **Switch to classic post table**).
