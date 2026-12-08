---
repo: "akitaonrails/frank_geary"
name: "frank_geary"
description: "Fork of gnome/geary from Gitlab with extra features on top (email autocomplete, hide accounts sidebar)"
readmeQualityOk: true
url: "https://github.com/akitaonrails/frank_geary"
language: "Vala"
languages: ["Vala"]
languagePcts: [90]
stars: 10
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 233
recentReleases: 5
createdAt: "2026-07-12T15:26:20Z"
lastCommitAt: "2026-12-08T13:46:58Z"
lastReleaseAt: "2026-12-05T00:56:54Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 85
undervaluedScore: 55
maintainers: ["akitaonrails", "gaupe75", "ThatOneCalculator"]
openGraphImageUrl: "https://opengraph.githubassets.com/0add307247d4964276a3c540986561af3e48714f043ff2e22bb98b2d5a3961ca/akitaonrails/frank_geary"
---

FrankGeary
==========

FrankGeary is a fork of the [GNOME Geary](https://gitlab.gnome.org/GNOME/geary)
email client that carries a small set of workflow improvements which are not
available upstream. The changes are maintained as native Vala patches on top of
current upstream Geary, kept deliberately small so the fork can track upstream
releases closely.

These improvements started life as two standalone GTK3 modules —
`geary-email-autocomplete` and `geary-hide-sidebar` — that injected the same
behavior into stock Geary at runtime via `GTK_MODULES`, patched launchers, and
pacman hooks. That approach worked without forking Geary, but it depended on
Geary's private widget internals and launcher files. FrankGeary replaces all of
that machinery with proper native implementations.

Features
--------

### Unified Inbox

With multiple accounts, select **Unified Inbox** at the top of **Inboxes** to
see conversations from all account inboxes in one feed, newest first. Each
conversation shows its account, and the sidebar shows the combined unread count.
