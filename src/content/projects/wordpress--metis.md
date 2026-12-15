---
repo: "WordPress/metis"
name: "metis"
description: "A block theme for creators, with flexible patterns and templates designed for refinement in the Site Editor."
readmeQualityOk: true
url: "https://github.com/WordPress/metis"
language: "PHP"
languages: ["PHP"]
languagePcts: [93]
stars: 26
forks: 13
openIssues: 21
closedIssues: 27
watchers: 1
contributors: 48
recentReleases: 0
createdAt: "2026-08-26T19:17:21Z"
lastCommitAt: "2026-12-15T09:51:27Z"
status: "thriving"
tags: []
healthScore: 87
undervaluedScore: 42
maintainers: ["MaggieCabrera", "henriqueiamarino", "juanfra"]
openGraphImageUrl: "https://opengraph.githubassets.com/b04afd2544e8a5959576f1c5aa631bfdf048ae4ea9d68edc1d41f9be380f7533/WordPress/metis"
---

# Mētis

Mētis is an official WordPress block theme currently under development.

## Development environment

The recommended development environment uses [`wp-env`](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-env/) so contributors can start the same WordPress configuration with a small set of commands.

### Requirements

- Node.js 24.18 or later
- npm
- Composer, for the PHP checks
- Docker Desktop or another running Docker-compatible daemon

If you use `nvm`, run `nvm use` to select the version in `.nvmrc`.

### First-time setup

```sh
npm install
npm run env:setup
```

This starts WordPress, mounts and activates Metis, and installs and activates the Theme Check plugin.

- Site: <http://localhost:8898>
- Administration: <http://localhost:8898/wp-admin/>
- Username: `admin`
- Password: `password`

WordPress debugging, script debugging, and theme development mode are enabled. PHP notices, warnings, and errors are written to `wp-content/debug.log` rather than displayed in the browser.
