---
repo: "omacom/omarchy-theme-registry"
name: "omarchy-theme-registry"
description: "Omarchy Theme Registry"
readmeQualityOk: true
url: "https://github.com/omacom/omarchy-theme-registry"
homepage: "https://themes.omarchy.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 11
forks: 17
openIssues: 129
closedIssues: 839
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-09-07T23:51:48Z"
lastCommitAt: "2026-12-29T11:58:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 66
maintainers: ["tahayvr", "dhh"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3d5f767377751d8ca845a052cd38039bbed8e014d415846e4eb21911d3b2a5d/omacom/omarchy-theme-registry"
---

# Omarchy Theme Registry

The list of community themes behind [themes.omarchy.org](https://themes.omarchy.org). Every theme here is a public GitHub repository that `omarchy theme install` can clone; this repo only records which ones are listed, checks them automatically, and publishes the catalog that the website reads.

## Submit your theme

1. Make a theme. The [Omarchy manual](https://omarchy.org/manual/making-your-own-theme/) has the full guide; the short version is a public GitHub repo named `omarchy-<name>-theme` with a `theme.toml` or `colors.toml`, a `backgrounds/` folder and a 16:9 `preview.png` at its root.
2. [**Submit a theme**](https://github.com/omacom/omarchy-theme-registry/issues/new?template=submit-theme.yml).
3. Within a few minutes a bot comments a validation report on the issue.
   - **Passed:** a pull request is opened for you and a maintainer merges it. The bot tells you on the issue; your theme appears on the site at the next catalog build, which runs every six hours.
   - **Needs changes:** fix what the report lists in your repo, then comment `/recheck` on the issue. No need to open a new one.
