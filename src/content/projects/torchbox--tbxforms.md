---
repo: "torchbox/tbxforms"
name: "tbxforms"
description: "A Torchbox-flavoured template pack for django-crispy-forms, adapted from crispy-forms-gds."
readmeQualityOk: true
url: "https://github.com/torchbox/tbxforms"
homepage: "https://pypi.org/project/tbxforms/"
language: "HTML"
languages: ["HTML", "Python", "SCSS"]
languagePcts: [46, 29, 24]
topics: ["django", "django-crispy-forms", "gds"]
stars: 6
forks: 7
openIssues: 5
closedIssues: 34
watchers: 10
contributors: 23
recentReleases: 0
createdAt: "2022-02-04T14:36:03Z"
lastCommitAt: "2026-12-17T10:19:18Z"
lastReleaseAt: "2025-08-18T08:40:27Z"
status: "thriving"
tags: ["hidden_gem", "community_watch", "fork_magnet"]
healthScore: 95
undervaluedScore: 53
maintainers: ["kylebayler"]
openGraphImageUrl: "https://opengraph.githubassets.com/684b939d773e17e18478cc9a0145dbb1335691e2dd68788e5b0e6b9b8969c957/torchbox/tbxforms"
discussionCount: 1
---

# Torchbox Forms

A Torchbox-flavoured template pack for [django-crispy-forms](https://github.com/django-crispy-forms/django-crispy-forms), adapted from [crispy-forms-gds](https://github.com/wildfish/crispy-forms-gds).

Out of the box, forms created with `tbxforms` will look like the
[GOV.UK Design System](https://design-system.service.gov.uk/), though many
variables can be customised.

## Requirements

- python `>=3.11`
- Django `>=5.2`
- django-crispy-forms `>=2.6,<3.0`
- wagtail `>=2.15` if using `WagtailBaseForm`
- sass `>=1.33.0` if building the sass yourself

> **Note**
>
> **[govuk-frontend](https://github.com/alphagov/govuk-frontend) will
> not, and does not need to, be installed to use this package.**
>
> All form-related styles from `govuk-frontend==5.4.1` have been
> copied into this project with the prepended "govuk-" replaced with
> "tbxforms-", e.g. `.govuk-button` to `.tbxforms-button` and
> `@mixin govuk-clearfix` to `@mixin tbxforms-clearfix`.

For non-government projects, installing the complete GOV.UK Frontend package
unnecessarily increases the bundle size as we only need form-related styles.
