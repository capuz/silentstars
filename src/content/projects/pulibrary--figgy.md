---
repo: "pulibrary/figgy"
name: "figgy"
description: "Valkyrie-based digital repository backend."
readmeQualityOk: true
url: "https://github.com/pulibrary/figgy"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [84]
stars: 39
forks: 7
openIssues: 157
closedIssues: 3869
watchers: 16
contributors: 33
recentReleases: 0
createdAt: "2017-07-24T18:39:22Z"
lastCommitAt: "2026-12-21T19:43:12Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 54
maintainers: ["renovate[bot]", "tpendragon", "eliotjordan"]
openGraphImageUrl: "https://opengraph.githubassets.com/40c9c53062d9776746666cee9a560dae7637ee658090d7858edb6c9c9d6f47c1/pulibrary/figgy"
---

# Figgy

A digital repository application in use at Princeton University Library for storing and managing digital representations of manuscripts, ephemera, vector, and raster data for export into a variety of front-end displays.

## Project Setup for Development and Test environments

### One-time setup

Follow these steps the first time you clone this project to run in dev or test.

### Devbox Setup

1. Install devbox (`./bin/first-time-setup.sh`)
1. `devbox shell`
1. `devbox run setup`

### Manual Setup:

#### Install Language Dependencies

- We use asdf to manage language dependencies. If you don't have it installed do `brew install asdf`.
- To support Java on Mac via asdf, add the following line to your `~/.asdfrc` file:
    ```
    java_macos_integration_enable = yes
    ```
- If your `~/.asdfrc` has this line you may need to remove it:
    ```
    legacy_version_file = yes
    ```
- After making these changes open a new terminal window for figgy.
- Run `./bin/setup_asdf`. This script ensures all required plugins are installed and then installs all language dependencies specified in `.tool-versions`.
