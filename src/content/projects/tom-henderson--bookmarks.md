---
repo: "tom-henderson/bookmarks"
name: "bookmarks"
description: "Replacement for del.icio.us"
readmeQualityOk: true
url: "https://github.com/tom-henderson/bookmarks"
homepage: "https://bookmarks.thx.nz/"
language: "Python"
languages: ["Python"]
languagePcts: [84]
stars: 6
forks: 0
openIssues: 10
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2016-09-09T20:51:05Z"
lastCommitAt: "2026-12-16T01:00:48Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 81
undervaluedScore: 69
maintainers: ["tom-henderson", "pyup-bot", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/4aa59b60f6fd2a37139fdef23e39880fa75d0929df2ff6ba924c466f4ce2bf3e/tom-henderson/bookmarks"
---

# Bookmarks

Bookmark manager to replace del.icio.us.

## Libraries Used:

### Django
- [Django](https://www.djangoproject.com/)
- [Django REST Framework](http://www.django-rest-framework.org/)
- [dj-database-url](https://github.com/kennethreitz/dj-database-url)
- [whitenoise](https://github.com/evansd/whitenoise)
- [django-taggit](https://github.com/alex/django-taggit)
- [django-taggit-helpers](https://github.com/mfcovington/django-taggit-helpers)
- [django-npm](https://github.com/kevin1024/django-npm)

### JavaScript
- [typeahead](https://github.com/twitter/typeahead.js)
- [bootstrap-datepicker](https://github.com/eternicode/bootstrap-datepicker)
- [bootstrap-tokenfield](https://github.com/sliptree/bootstrap-tokenfield)

### Integrations
- Heroku Slack Webhooks

## Trusted proxy header (remote user) authentication

Optional, and **disabled by default**. When the app runs behind a reverse proxy
that authenticates users itself (e.g. Traefik `forwardAuth` with Tinyauth /
Pocket ID), the proxy can pass the logged-in user's identity in a request
header and Django will log that user in automatically. The normal
username/password login keeps working as a fallback.
