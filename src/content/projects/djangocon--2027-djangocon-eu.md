---
repo: "djangocon/2027.djangocon.eu"
name: "2027.djangocon.eu"
description: "DjangoCon Europe 2027"
readmeQualityOk: true
url: "https://github.com/djangocon/2027.djangocon.eu"
homepage: "https://2027.djangocon.eu"
language: "CSS"
languages: ["CSS", "JavaScript"]
languagePcts: [42, 21]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 26
recentReleases: 0
createdAt: "2026-08-12T10:58:43Z"
lastCommitAt: "2026-12-08T17:58:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 60
maintainers: ["thevvalverde", "afonsosantos", "anze3db"]
openGraphImageUrl: "https://opengraph.githubassets.com/7017865ad42c9f55559049e7e0cfb025b47ec3f35ac26a66b3bb81344f3b647b/djangocon/2027.djangocon.eu"
---

🌍 [2027.djangocon.eu](https://2027.djangocon.eu/) \
📍 Innsbruck, Austria \
📅 17–21 February 2027

## Local development

Requirements: Docker and [just](https://just.systems) (`brew install just`).

```bash
just build   # creates .envs/.django if missing and builds the images
just up      # django on http://localhost:8000, browser-sync on http://localhost:3000
just logs    # follow the logs (or `just logs node`)
just down
```

`just` on its own lists every recipe. The node container watches `djangocon/static/sass`
and recompiles `project.css` on change — edit the SCSS, never the CSS. Other useful
recipes: `just manage <cmd>`, `just shell`, `just lint` (all pre-commit hooks),
`just pytest`, `just assets` (one-off SCSS/JS build), `just collectstatic`.

The site has no database and no models: every page is rendered from the files in
`djangocon/content/`. There is nothing to migrate.

### The schedule

The programme is managed in [pretalx](https://pretalx.evolutio.pt/djangocon-europe-2027/)
and copied into the repository, never fetched at request time:

```bash
just schedule   # or: python manage.py fetch_schedule
```
