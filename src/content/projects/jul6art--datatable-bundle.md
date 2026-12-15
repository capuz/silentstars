---
repo: "jul6art/datatable-bundle"
name: "datatable-bundle"
description: "Server-driven datatables over an API Platform collection: pagination, sorting, filters, bulk actions, per-user views and live refresh over Mercure"
readmeQualityOk: true
url: "https://github.com/jul6art/datatable-bundle"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [49, 42]
topics: ["api-platform", "datatables", "mercure", "php", "stimulus", "symfony", "symfony-bundle"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-22T16:32:15Z"
lastCommitAt: "2026-12-15T16:59:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 46
maintainers: ["jul6art"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b55606f6564ce9a56bc9fec8e303fa210a12fcc35725afa78be12aa5e5b26cd/jul6art/datatable-bundle"
---

Symfony datatable bundle
========================

A server-driven table over an API Platform collection: pagination, sorting, global search, column
filters, per-row and bulk actions, confirmation modals, and live refresh over Mercure — declared in
PHP, drawn by one Stimulus controller.

Extracted from an application that runs sixty of them.

Requirements
------------

- PHP ^8.6
- Symfony ^7.4 || ^8.0

Suggested, and what each unlocks:

| Package | Without it |
| --- | --- |
| `twig/twig` | the three Twig extensions and the two partials are not registered; only the PHP configuration providers are |
| `symfony/security-csrf` | `_csrf.html.twig` and `_preferences.html.twig` call `csrf_token()`, which does not exist — the partial fails at render. The preferences endpoint then skips its token check, `SameSite=Lax` remaining the baseline |
| `api-platform/core` | nothing to read: the filter conventions the helpers produce (`?param[after]=`) are API Platform's |
| `jul6art/api-bundle` | no `OrSearchFilter` for the global search, no `CaseInsensitiveOrderFilter` for the sort |
