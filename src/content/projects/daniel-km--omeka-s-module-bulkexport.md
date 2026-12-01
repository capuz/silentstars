---
repo: "Daniel-KM/Omeka-S-module-BulkExport"
name: "Omeka-S-module-BulkExport"
description: "Module for Omeka S that allows to export metadata of resources in a specified format (csv by default) in bulk"
readmeQualityOk: true
url: "https://github.com/Daniel-KM/Omeka-S-module-BulkExport"
language: "PHP"
languages: ["PHP"]
languagePcts: [91]
topics: ["omeka-s", "omeka-s-module", "exporter"]
stars: 5
forks: 8
openIssues: 1
closedIssues: 17
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2019-02-26T06:23:03Z"
lastCommitAt: "2026-11-30T00:00:00Z"
lastReleaseAt: "2020-09-28T09:54:53Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 93
undervaluedScore: 86
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/ab94a3fd05a7e2a586db387e73703cb2ab0799bcefabfaff0d2092c90bfba858/Daniel-KM/Omeka-S-module-BulkExport"
---

Bulk Export (module for Omeka S)
================================

> __New versions of this module and support for Omeka S version 3.0 and above
> are available on [GitLab], which seems to respect users and privacy better
> than the previous repository.__

[Bulk Export] is a generic export module for [Omeka S] that provides common
output formats (json, xml, spreadsheet, text), both for admin, public and api
sides. It is easily extensible by other modules.

Just add an extension to the resource browse, resource show pages or api pages,
for example `/admin/item.ods`, `/s/fr/151.odt`, `/api/items.tsv`, or `/api-local/item/151.table.json`
(integration of the old feature from module [Api Info]).

For complex requests, numerous resources, or slow output, for example the `geojson`
that requires calls to remote https://geonames.org, you can use a specific page
in the admin board.

All outputs can be configured in admin settings and in site settings.

The list of available output can be added to resource browse view and in
resource show view via a resource page block or via an event.
