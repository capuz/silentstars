---
repo: "y-a-v-a/quicklooks"
name: "quicklooks"
description: "Syntax-coloured Quick Look previews for YAML, INI, TOML, JSON and JSONL on macOS. No Xcode project, installs to ~/Applications."
readmeQualityOk: true
url: "https://github.com/y-a-v-a/quicklooks"
language: "Swift"
languages: ["Swift"]
languagePcts: [93]
topics: ["appex", "finder", "ini", "json", "jsonl", "macos", "ndjson", "quicklook", "quicklook-extension", "swift"]
stars: 8
forks: 3
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-08-21T13:27:07Z"
lastCommitAt: "2026-12-19T09:34:51Z"
lastReleaseAt: "2026-12-11T20:13:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 51
maintainers: ["y-a-v-a", "Trinity12nl"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1341840138/25d2499b-fa80-4ac1-9c09-a40930bee496"
---

# Quick Look for config formats on macOS

Space-bar previews for the config and data formats macOS leaves blank or
renders plain, syntax coloured, installed to `~/Applications` — no sudo, no
`/Applications` clutter, no Xcode project.

Documentation: <https://y-a-v-a.github.io/quicklooks/>

| Extensions | Type | Previewer | Before |
| --- | --- | --- | --- |
| `.yaml` `.yml` | `public.yaml` | `YAMLPreviewer` | nothing |
| `.ini` | `com.microsoft.ini` | `INIPreviewer` | nothing |
| `.cfg` `.config` `.toml` | `public.toml` | `INIPreviewer` | nothing |
| `.json` | `public.json` | `JSONPreviewer` | plain built-in preview |
| `.jsonc` `.json5` | `nl.vincentbruijn.jsonc`, `nl.vincentbruijn.json5` | `JSONPreviewer` | nothing |
| `.jsonl` `.ndjson` | `nl.vincentbruijn.jsonl` | `JSONLPreviewer` | nothing |
| `*.Dockerfile` `*.Containerfile` | `nl.vincentbruijn.dockerfile` | `DockerfilePreviewer` | nothing |
| dotfiles, `Dockerfile`, `Brewfile` and other extensionless text, SQLite and archives | `public.data` | `DotfilePreviewer` | nothing |
| `.conf` `.env` `.tf` `.lock` `.properties` `.service` … | `nl.vincentbruijn.config-text` | `DotfilePreviewer` | nothing |
