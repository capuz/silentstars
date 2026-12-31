---
repo: "enso-ui/ui"
name: "ui"
description: "Laravel Enso UI"
readmeQualityOk: true
url: "https://github.com/enso-ui/ui"
language: "Vue"
languages: ["Vue", "JavaScript"]
languagePcts: [44, 42]
topics: ["vue", "user-interface", "vuejs", "enso-ui"]
stars: 9
forks: 10
openIssues: 0
closedIssues: 28
watchers: 3
contributors: 10
recentReleases: 0
createdAt: "2019-02-24T11:14:47Z"
lastCommitAt: "2026-12-31T11:26:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 75
undervaluedScore: 54
maintainers: ["aocneanu"]
openGraphImageUrl: "https://opengraph.githubassets.com/91d3d69f48f8564a10cb84a332f8f3753bfcc9876da5bfd267d496ec89bfdee2/enso-ui/ui"
---

# UI
## Description
Application shell and core layout services for Enso UI.
## Installation
Install the package:

```bash
yarn add @enso-ui/ui
```
## Features
- exports the application root shell used by Enso UI apps
- provides route mapping, HTTP, i18n, toastr, and error handling through Vue inject
- switches between auth, home, and default layouts based on app state
- includes an ESM-safe event bus with `$on`, `$once`, `$off`, and `$emit`
- normalizes shared Bulma styles, including compact `.tag.is-small` sizing
- adds the shell-owned `System > Logins` route and page for the backend login history table
- limits the login user filter options to the selected role, clearing incompatible user selections
## Usage
```vue
<script setup>
import Root from '@enso-ui/ui/bulma';
</script>

<Root v-slot="{ home, isAuth }">
    <router-view v-if="isAuth || home" />
</Root>
```
